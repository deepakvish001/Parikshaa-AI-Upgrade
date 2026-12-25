import sys


def pair_counts(red, blue, calls):
    # calls holds (1, i, v) or (2, t); i starts from 1. Return the answers of kind 2.
    have = {}
    for score in blue:
        have[score] = have.get(score, 0) + 1
    answers = []
    for call in calls:
        if call[0] == 1:
            i = call[1] - 1
            have[blue[i]] -= 1
            blue[i] += call[2]
            have[blue[i]] = have.get(blue[i], 0) + 1  # viz: add
        else:
            t = call[1]
            total = 0
            for r in red:
                total += have.get(t - r, 0)
            answers.append(total)  # viz: ask
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, q = data[0], data[1], data[2]
    red = data[3:3 + n]
    blue = data[3 + n:3 + n + m]
    at = 3 + n + m
    calls = []
    for _ in range(q):
        size = 3 if data[at] == 1 else 2
        calls.append(data[at:at + size])
        at += size
    print(*pair_counts(red, blue, calls), sep="\n")


main()
