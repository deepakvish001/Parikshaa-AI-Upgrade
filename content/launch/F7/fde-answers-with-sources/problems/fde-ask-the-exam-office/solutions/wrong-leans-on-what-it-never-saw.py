import sys
import json
import re


def pieces(text):
    return re.findall(r"[0-9]+|[^\W\d_]+", text.lower().replace(",", ""))


def numbers(text):
    return {w for w in pieces(text) if w[0].isdigit()}


def stands_in(quote, text):
    q, t = pieces(quote), pieces(text)
    return bool(q) and any(t[i:i + len(q)] == q for i in range(len(t) - len(q) + 1))


class Desk:
    """The university's search and the model, both played from the case."""

    def __init__(self, passages, model):
        self.passages, self.model, self.asked, self.searches = passages, model, [], 0

    def search(self, question):
        self.searches += 1
        if self.searches > 1:
            sys.exit("the search was called twice")
        return [dict(p) for p in self.passages]

    def ask(self, question, passages, note):
        self.asked.append([note, [p["id"] for p in passages]])
        if len(self.asked) > 100:
            sys.exit("more than 100 calls to the model: does your loop end?")
        answer = self.model[min(len(self.asked), len(self.model)) - 1]
        return None if answer is None else dict(answer)


def reply(question, desk, floor, need, tries):
    found = desk.search(question)
    given = [p for p in found if p["score"] >= floor]
    if not given:
        return {"office": "nothing found"}
    texts = {p["id"]: p["text"] for p in found}

    def fault(said):
        if said["source"] not in texts:
            return "source"
        if not stands_in(said["quote"], texts[said["source"]]):
            return "quote"
        if not numbers(said["answer"]) <= numbers(said["quote"]):
            return "number"
        return ""

    note, first, proved = "", None, 0
    while need - proved <= tries:
        said = desk.ask(question, given, note)
        tries -= 1
        if said is None:
            return {"office": "not known"}
        note = fault(said)
        if note:
            continue
        if first is None:
            first = said
        elif numbers(said["answer"]) != numbers(first["answer"]):
            return {"office": "two answers"}
        proved += 1
        if proved == need:
            return {"answer": first["answer"], "source": first["source"]}
    return {"office": "not proved"}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case["passages"], case["model"])
        result = reply(case["question"], desk, case["floor"], case["need"], case["tries"])
        print(json.dumps({"result": result, "asked": desk.asked}, sort_keys=True))


main()
