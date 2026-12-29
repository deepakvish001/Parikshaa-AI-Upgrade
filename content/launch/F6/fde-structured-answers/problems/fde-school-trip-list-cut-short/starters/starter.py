import sys
import json


class Model:
    """The model's side: it writes the travellers you do not hold, and its text is cut at the limit."""

    LOOK = {"tight": {"separators": (",", ":")}, "spaced": {}, "lines": {"indent": 1}}

    def __init__(self, case):
        self.case, self.calls = case, []

    def ask(self, have):
        self.calls.append(len(have))
        if len(self.calls) > 500:
            sys.exit("more than 500 calls: does your loop end?")
        case = self.case
        held = [x for x in case["travellers"] if x["ref"] in have]
        again = held[max(0, len(held) - case["repeats"]):]
        rest = [x for x in case["travellers"] if x["ref"] not in have]
        whole = {**case["before"], "travellers": again + rest, **case["after"]}
        text = json.dumps(whole, ensure_ascii=False, **self.LOOK[case["style"]])
        return {"text": text[:case["room"]], "cut": len(text) > case["room"]}


def whole_list(model):
    # TODO: keep what arrived whole and ask for the rest
    reply = model.ask([])
    return {"travellers": json.loads(reply["text"])["travellers"], "complete": True}


def main():
    for _ in range(int(input())):
        model = Model(json.loads(input()))
        answer = whole_list(model)
        print(json.dumps({"answer": answer, "calls": model.calls}, sort_keys=True))


main()
