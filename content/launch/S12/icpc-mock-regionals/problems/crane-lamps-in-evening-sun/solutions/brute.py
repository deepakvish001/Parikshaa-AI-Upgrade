import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    cranes = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    out = []
    at = 2 + 2 * n
    for _ in range(q):
        p, d = int(data[at]), int(data[at + 1])
        at += 2
        best = -1
        lit = 0
        for x, h in cranes:
            level = h * d + p * x
            if level > best:
                lit += 1
                best = level
        out.append(lit)
    print(*out)


main()
