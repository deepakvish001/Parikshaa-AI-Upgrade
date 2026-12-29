import sys
import json
import re

ASK = "Fix these and send the whole JSON again:"


def check(request):
    """The desk's rules: the list of errors of a dict."""
    errors = []
    if request.get("kind") not in ("flight", "train", "hotel"):
        errors.append("kind: must be flight, train or hotel")
    if not isinstance(request.get("city"), str) or not request["city"].strip():
        errors.append("city: must be a text")
    if type(request.get("travellers")) is not int or not 1 <= request["travellers"] <= 9:
        errors.append("travellers: must be a whole number from 1 to 9")
    if not isinstance(request.get("date"), str) or not re.fullmatch("[0-9]{4}-[0-9]{2}-[0-9]{2}", request["date"]):
        errors.append("date: must look like 2027-03-14")
    return errors


class Model:
    """The model's side: it reads your messages and repairs what they name."""

    def __init__(self, case):
        self.case, self.last, self.told = case, None, []
        self.fixes = {name: list(values) for name, values in case["fixes"].items()}

    def ask(self, messages):
        want = ["user"] if self.last is None else ["user", "assistant", "user"]
        if [m["role"] for m in messages] != want:
            sys.exit("call %d: the roles must be %s" % (len(self.told) + 1, ", ".join(want)))
        if messages[0]["content"] != self.case["message"]:
            sys.exit("the first message must be the customer's text")
        if self.last is None:
            self.told.append([])
            self.last = self.case["first"]
            return self.last
        if messages[1]["content"] != self.last:
            sys.exit("the second message must be the model's last reply, unchanged")
        head, *rows = messages[2]["content"].split("\n")
        if head != ASK or any(row[:2] != "- " for row in rows):
            sys.exit("the third message must be the line '%s' and one line '- ...' for each error" % ASK)
        self.told.append([row[2:] for row in rows])
        if len(self.told) > 1000:
            sys.exit("more than 1000 calls: does your loop end?")
        for row in rows:
            name = row[2:].split(":")[0]
            if name in self.fixes:
                values = self.fixes[name]
                value = values.pop(0) if len(values) > 1 else values[0]
                self.last = value if name == "reply" else json.dumps({**json.loads(self.last), name: value})
        return self.last


def get_request(model, check, message, max_tries):
    messages = [{"role": "user", "content": message}]
    for _ in range(max_tries + 1):
        reply = model.ask(messages)
        try:
            request = json.loads(reply)
        except ValueError:
            request = None
        if isinstance(request, dict):
            errors = check(request)
        else:
            errors = ["reply: must be one JSON object"]
        if not errors:
            return {"request": request, "errors": []}
        note = "\n".join([ASK] + ["- " + error for error in errors])
        messages = [messages[0], {"role": "assistant", "content": reply}, {"role": "user", "content": note}]
    return {"request": None, "errors": errors}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        model = Model(case)
        answer = get_request(model, check, case["message"], case["max_tries"])
        print(json.dumps({"answer": answer, "told": model.told}, sort_keys=True))


main()
