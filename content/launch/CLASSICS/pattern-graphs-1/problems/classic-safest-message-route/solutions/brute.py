import sys


def main():
    data = sys.stdin.read().split()
    n, m, s, t = (int(x) for x in data[:4])
    paths = [(int(data[4 + 3 * i]), int(data[5 + 3 * i]), int(data[6 + 3 * i])) for i in range(m)]
    best = [0.0] * (n + 1)
    best[s] = 1.0
    changed = True
    while changed:
        changed = False
        for u, v, p in paths:
            for a, b in ((u, v), (v, u)):
                c = best[a] * p / 100
                if c > best[b]:
                    best[b] = c
                    changed = True
    print("%.9f" % best[t])


main()
