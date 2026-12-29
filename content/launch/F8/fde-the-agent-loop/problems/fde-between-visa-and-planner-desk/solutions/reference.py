import sys
import json


class Desks:
    """The agents: each answers from its list and notes what paper it was given."""

    def __init__(self, replies):
        self.replies, self.names, self.turn, self.asked = replies, set(replies), {}, []

    def ask(self, name, paper):
        self.asked.append({"name": name, "facts": dict(paper["facts"]), "notes": len(paper["notes"])})
        if len(self.asked) > 500:
            sys.exit("more than 500 desks asked: does your loop end?")
        k = self.turn.get(name, 0)
        self.turn[name] = k + 1
        return json.loads(json.dumps(self.replies[name][min(k, len(self.replies[name]) - 1)]))


def handle(desks, start, request, most):
    paper = {"request": request, "facts": {}, "notes": []}
    let_go, name, handed = {}, start, 0
    while True:
        reply = desks.ask(name, paper)
        if "answer" in reply:
            return {"answer": reply["answer"], "by": name}
        paper["facts"].update({k: v for k, v in reply["facts"].items() if v is not None})
        paper["notes"].append({"by": name, "note": reply["note"]})
        let_go[name] = dict(paper["facts"])
        other = reply["to"]
        if other not in desks.names:
            return {"person": "no such desk", "paper": paper}
        if let_go.get(other) == paper["facts"]:
            return {"person": "going round", "paper": paper}
        if handed == most:
            return {"person": "too many", "paper": paper}
        name = other
        handed += 1


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desks = Desks(case["desks"])
        returned = handle(desks, case["start"], case["request"], case["most"])
        print(json.dumps({"asked": desks.asked, "returned": returned}, sort_keys=True))


main()
