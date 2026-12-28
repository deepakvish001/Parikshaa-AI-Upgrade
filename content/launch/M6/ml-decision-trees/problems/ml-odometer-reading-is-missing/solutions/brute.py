import sys


def gini(pile):
    p = sum(pile) / len(pile)
    return 2 * p * (1 - p)


def cut_with_gaps(km, engine, least):
    known = sorted(set(x for x in km if x == x))
    gone = sum(1 for x in km if x != x)
    n = len(km)
    found = []
    for a, b in zip(known, known[1:]):
        cut = (a + b) / 2
        for side in "LR":
            left, right = [], []
            for x, e in zip(km, engine):
                goes = side == "L" if x != x else x <= cut
                (left if goes else right).append(e)
            if len(left) < least or len(right) < least:
                continue
            fall = gini(engine) - len(left) / n * gini(left) - len(right) / n * gini(right)
            shown = side
            if gone == 0:
                shown = "L" if len(left) >= len(right) else "R"
            found.append((cut, shown, fall))
    if not found:
        return None
    top = max(f[2] for f in found)
    if top < 1e-9:
        return None
    return [f for f in found if f[2] > top - 1e-9][0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, least = int(data[at]), int(data[at + 1])
        at += 2
        km = [float(x) for x in data[at:at + n]]
        at += n
        engine = [int(x) for x in data[at:at + n]]
        at += n
        got = cut_with_gaps(km, engine, least)
        print("none" if got is None else "%.6f %s %.6f" % got)


main()
