import sys


def apply(kind, x, p):
    if kind == "add":
        return p + x
    if kind == "atmost":
        return x if x < p else p
    if kind == "atleast":
        return x if x > p else p
    rest = p % x
    return p if rest == 0 else p + (x - rest)


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    rules = [(data[2 + 2 * i], int(data[3 + 2 * i])) for i in range(n)]
    at = 2 + 2 * n
    for _ in range(q):
        l, r, p = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        for kind, x in rules[l - 1:r]:
            p = apply(kind, x, p)
        print(p, p)


main()
