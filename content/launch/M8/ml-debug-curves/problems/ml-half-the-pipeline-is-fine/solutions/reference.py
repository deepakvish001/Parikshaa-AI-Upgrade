import sys
import numpy as np


def blame(n, ask):
    good, bad = 0, n
    skipped = []
    while bad - good - 1 > len(skipped):
        stage = good + 1 + (bad - good - 1 - len(skipped)) // 2
        for old in skipped:
            if old > stage:
                break
            stage += 1
        answer = ask(stage)
        if answer == "skip":
            skipped = sorted(skipped + [stage])
            continue
        if answer == "same":
            good = stage
        else:
            bad = stage
        skipped = [old for old in skipped if good < old < bad]
    return good, bad


def make_ask(state, limit):
    """ask(stage) for one case; state holds 0, 1 or 2 for every stage."""
    left = [limit]

    def ask(stage):
        if not 0 <= stage < len(state):
            print("No such stage")
            sys.exit(0)
        if left[0] == 0:
            print("Too many questions")
            sys.exit(0)
        left[0] -= 1
        return ("same", "different", "skip")[state[stage]]

    return ask


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, f, s = [int(x) for x in data[at:at + 3]]
        at += 3
        state = np.zeros(n + 1, dtype=np.int64)
        state[f:] = 1
        state[data[at:at + s]] = 2
        at += s
        limit = (n - 1).bit_length() + s + 2
        good, bad = blame(n, make_ask(state, limit))
        print(good, bad)


main()
