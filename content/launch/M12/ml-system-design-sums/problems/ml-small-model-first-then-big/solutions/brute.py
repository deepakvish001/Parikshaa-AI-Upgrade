import sys
import itertools


def cheapest_cascade(small, big, slice_of, conf, small_ok, big_ok, target):
    asks = list(zip(slice_of, conf, small_ok, big_ok))
    choices = []
    for g in range(len(small)):
        choices.append(sorted(set(c for s, c, _, _ in asks if s == g) | {2.0}))
    best = None
    for lines in itertools.product(*choices):
        cost = right = 0
        for g, c, a, b in asks:
            if lines[g] == 2.0:
                cost += big[g]
                right += b
            elif c >= lines[g]:
                cost += small[g]
                right += a
            else:
                cost += small[g] + big[g]
                right += b
        if right * 100 >= target * len(asks):
            key = (cost, -right, lines)
            if best is None or key < best:
                best = key
    if best is None:
        return None
    return best[0], -best[1], best[2]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        G, n, target = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        parts = []
        for size, kind in ((G, int), (G, int), (n, int), (n, float), (n, int), (n, int)):
            parts.append([kind(x) for x in data[at:at + size]])
            at += size
        got = cheapest_cascade(*parts, target)
        if got is None:
            print(-1)
        else:
            print(got[0], got[1], *["%.3f" % x for x in got[2]])


main()
