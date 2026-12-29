import sys
import json


class Courier:
    """The courier's side: the label moves through its states while the clock runs."""

    def __init__(self, states):
        self.states, self.clock, self.asked = states, 0, []

    def ask(self):
        if len(self.asked) > 5000:
            sys.exit("more than 5000 asks: does your loop end?")
        self.asked.append(self.clock)
        start = 0
        for word, seconds in self.states[:-1]:
            start += seconds
            if self.clock < start:
                return word
        return self.states[-1][0]

    def now(self):
        return self.clock

    def sleep(self, s):
        self.clock += s


def wait_for_label(courier, first, top, patience):
    before, wait = None, first
    while True:
        answer = courier.ask()
        left = patience - courier.now()
        if answer != before:
            wait = first
        if answer in ("ready", "failed") or wait > left:
            return answer
        courier.sleep(min(wait, left))
        wait = min(top, wait * 2)
        before = answer


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        courier = Courier(case["states"])
        answer = wait_for_label(courier, case["first"], case["top"], case["patience"])
        print(json.dumps({"answer": answer, "asked": courier.asked}, sort_keys=True))


main()
