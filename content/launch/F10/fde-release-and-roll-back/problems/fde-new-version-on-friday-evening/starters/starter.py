import json
from collections import deque


class Watch:
    def __init__(self, rules):
        self.rules = rules
    def minute(self, new, old):
        # TODO: "stay", "next" or "go back"
        return "stay"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        watch = Watch(case["rules"])
        print(json.dumps([watch.minute(new, old) for new, old in case["minutes"]]))


main()
