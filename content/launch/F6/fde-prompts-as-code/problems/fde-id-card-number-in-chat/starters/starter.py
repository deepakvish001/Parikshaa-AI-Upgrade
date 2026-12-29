import json
import re

class Desk:
    def __init__(self, may_go):
        self.may_go = may_go
    def prompt(self, booking, message):
        # TODO: only allowed fields, then hide the private numbers
        return message
    def answer(self, reply):
        return reply


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk, out = Desk(case["may_go"]), []
        for step in case["steps"]:
            out.append(getattr(desk, step[0])(*step[1:]))
        print(json.dumps(out))


main()
