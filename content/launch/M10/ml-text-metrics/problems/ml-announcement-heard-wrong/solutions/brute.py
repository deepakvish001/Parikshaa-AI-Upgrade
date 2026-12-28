import sys


sys.setrecursionlimit(10000)


def distance(a, b):
    seen = {}

    def go(i, j):
        if i == len(a):
            return len(b) - j
        if j == len(b):
            return len(a) - i
        if (i, j) not in seen:
            if a[i] == b[j]:
                seen[i, j] = go(i + 1, j + 1)
            else:
                seen[i, j] = 1 + min(go(i + 1, j), go(i, j + 1), go(i + 1, j + 1))
        return seen[i, j]

    return go(0, 0)


def rate(pairs):
    wrong = sum(distance(a, b) for a, b in pairs)
    size = sum(len(a) for a, b in pairs)
    if size == 0:
        return 1.0 if wrong else 0.0
    return wrong / size


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n = int(rows[at])
        said = ["" if r == "-" else r for r in rows[at + 1:at + 1 + 2 * n]]
        at += 1 + 2 * n
        pairs = [(said[2 * i], said[2 * i + 1]) for i in range(n)]
        print("%.6f %.6f" % (rate([(a.split(), b.split()) for a, b in pairs]), rate(pairs)))


main()
