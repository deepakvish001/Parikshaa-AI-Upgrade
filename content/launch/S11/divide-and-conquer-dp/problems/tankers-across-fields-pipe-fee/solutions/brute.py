import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    m, w = data[0], data[1]
    at = 2
    best = [0] * (w + 1)
    for _ in range(m):
        fee, s = data[at], data[at + 1]
        at += 2
        units = []
        for _ in range(s):
            units += [data[at + 1]] * data[at]
            at += 2
        new = best[:]
        for x in range(w + 1):
            earned = -fee
            for d in range(1, min(x, len(units)) + 1):
                earned += units[d - 1]
                new[x] = max(new[x], best[x - d] + earned)
        best = new
    print(best[w])


main()
