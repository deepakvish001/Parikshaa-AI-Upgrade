import sys


def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    e = [(int(d[i]), int(d[i + 1]), int(d[i + 2])) for i in range(1, len(d), 3)]

    def best(at, used):
        if at == len(e):
            return 0
        a, b, w = e[at]
        r = best(at + 1, used)
        if a not in used and b not in used:
            r = max(r, w + best(at + 1, used | {a, b}))
        return r

    print(*[w + best(0, frozenset((a, b))) for a, b, w in e])


main()
