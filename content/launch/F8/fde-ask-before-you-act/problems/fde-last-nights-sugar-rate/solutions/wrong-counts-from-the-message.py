import sys
import json


class Desk:
    """The mill, Harish and the clock."""

    def __init__(self, case):
        self.case, self.clock, self.looks = case, 0, 0
        self.asked, self.placed = [], []

    def now(self):
        return self.clock

    def rate(self):
        self.looks += 1
        if self.looks > 1000:
            sys.exit("more than 1000 questions to the mill: does your loop end?")
        self.clock += self.case["look"]
        return [r for start, r in self.case["rates"] if start <= self.clock][-1]

    def ask(self, rate):
        if len(self.asked) >= self.case["tries"]:
            sys.exit("Harish was asked more often than allowed")
        a = self.case["answers"][len(self.asked)]
        self.asked.append(rate)
        pressed = self.clock + a["after"]
        self.clock = pressed + a["late"]
        return {"yes": a["yes"], "at": pressed, "good_for": a["good_for"]}

    def place(self, rate):
        self.placed.append([self.clock, rate])


def buy(desk, tries):
    rate = desk.rate()
    for _ in range(tries):
        answer = desk.ask(rate)
        if not answer["yes"]:
            return "refused"
        answer["at"] = desk.now()
        fresh = desk.rate()
        if fresh <= rate and desk.now() <= answer["at"] + answer["good_for"]:
            desk.place(fresh)
            return "placed"
        rate = fresh
    return "gave up"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case)
        end = buy(desk, case["tries"])
        print(json.dumps({"end": end, "asked": desk.asked, "placed": desk.placed}, sort_keys=True))


main()
