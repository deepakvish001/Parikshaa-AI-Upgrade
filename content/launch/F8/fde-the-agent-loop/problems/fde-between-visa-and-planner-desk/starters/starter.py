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
    # TODO: carry the paper from desk to desk
    return {"person": "too many", "paper": {}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desks = Desks(case["desks"])
        returned = handle(desks, case["start"], case["request"], case["most"])
        print(json.dumps({"asked": desks.asked, "returned": returned}, sort_keys=True))


main()
