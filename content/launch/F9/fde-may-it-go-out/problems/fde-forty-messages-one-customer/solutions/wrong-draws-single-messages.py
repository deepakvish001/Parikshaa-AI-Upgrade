import sys
import json


class Numbers:
    """The numbers of one seed: the same seed gives the same row of numbers on every machine."""

    def __init__(self, seed):
        self.state, self.calls = seed, 0

    def draw(self, n):
        self.calls += 1
        if self.calls > 500000:
            sys.exit("draw was called more than 500000 times: does your loop end?")
        self.state = (self.state * 1103515245 + 12345) % 2147483648
        return (self.state >> 12) % n


def by_luck(messages, rounds, sure, draw):
    gain = {}
    for m in messages:
        name = m["customer"]
        gain[name] = gain.get(name, 0) + m["new_ok"] - m["old_ok"]
    gains = [m["new_ok"] - m["old_ok"] for m in messages]
    won = 0
    for _ in range(rounds):
        if sum(gains[draw(len(gains))] for _ in gains) > 0:
            won += 1
    return {"gain": sum(gains), "won": won, "real": won * 100 >= sure * rounds}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = by_luck(case["messages"], case["rounds"], case["sure"], Numbers(case["seed"]).draw)
        print(json.dumps(out, sort_keys=True))


main()
