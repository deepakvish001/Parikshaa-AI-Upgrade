import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, k, C = data[at:at + 4]
        at += 4
        rows = []
        for i in range(n):
            rows.append(data[at:at + d + 1])
            at += d + 1
        q = data[at:at + d]
        at += d
        pairs = sorted((sum((rows[i][j] - q[j]) ** 2 for j in range(d)), i) for i in range(n))[:k]
        same = [i for far, i in pairs if far == 0]
        got = [0.0] * C
        if same:
            for i in same:
                got[rows[i][d]] += 1.0
        else:
            for far, i in pairs:
                got[rows[i][d]] += 1.0 / far ** 0.5
        total = sum(got)
        got = [g / total for g in got]
        top = max(got)
        best = min(c for c in range(C) if top - got[c] <= 1e-9)
        print(best, " ".join("%.6f" % g for g in got))


main()
