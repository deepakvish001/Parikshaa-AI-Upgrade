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
    # TODO: prove it, or name the office
    found = desk.search(question)
    said = desk.ask(question, found, "") if found else None
    return {"answer": said["answer"], "source": said["source"]} if said else {"office": "not known"}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case["passages"], case["model"])
        result = reply(case["question"], desk, case["floor"], case["need"], case["tries"])
        print(json.dumps({"result": result, "asked": desk.asked}, sort_keys=True))


main()
