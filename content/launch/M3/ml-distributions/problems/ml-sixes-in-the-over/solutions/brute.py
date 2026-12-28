import sys


def six_chances(n, p, k):
    have = [1.0]
    for _ in range(n):
        after = [0.0] * (len(have) + 1)
        for sixes, c in enumerate(have):
            after[sixes] += c * (1 - p)
            after[sixes + 1] += c * p
        have = after
    exact, at_least = [], []
    for want in k:
        exact.append(have[want] if want <= n else 0.0)
        at_least.append(sum(have[want:]))
    return exact, at_least


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, m = int(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        k = [int(v) for v in data[at:at + m]]
        at += m
        for e, a in zip(*six_chances(n, p, k)):
            print("%.6f %.6f" % (e, a))


main()
