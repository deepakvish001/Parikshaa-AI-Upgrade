import json
from collections import deque


class Watch:
    def __init__(self, rules):
        self.rules = rules
        self.over = False
        self.fresh()

    def fresh(self):
        self.last = deque()
        self.sums = [0, 0, 0, 0]
        self.good = self.bad = 0

    def count(self, report):
        errors = sum(n for kind, n in report["errors"].items() if kind not in self.rules["ignore"])
        return report["tries"], errors

    def minute(self, new, old):
        if self.over:
            return "go back"
        r = self.rules
        row = self.count(new) + self.count(old)
        self.last.append(row)
        self.sums = [a + b for a, b in zip(self.sums, row)]
        if len(self.last) > r["window"]:
            self.sums = [a - b for a, b in zip(self.sums, self.last.popleft())]
        new_tries, new_errors, old_tries, old_errors = self.sums
        if new_tries < r["enough"]:
            return "stay"
        if old_tries == 0:
            worse = new_errors > 0
        else:
            worse = new_errors * old_tries > r["times"] * old_errors * new_tries
        if worse and new_errors >= r["least"]:
            self.bad, self.good = self.bad + 1, 0
        else:
            self.bad, self.good = 0, self.good + 1
        if self.bad == r["bad"]:
            self.over = True
            return "go back"
        if self.good == r["good"]:
            self.good = self.bad = 0
            return "next"
        return "stay"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        watch = Watch(case["rules"])
        print(json.dumps([watch.minute(new, old) for new, old in case["minutes"]]))


main()
