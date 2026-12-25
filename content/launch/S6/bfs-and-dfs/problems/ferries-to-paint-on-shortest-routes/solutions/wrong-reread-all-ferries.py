import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, a, b = data[:4]
    pairs = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    far = 10**9

    def counts(start):
        best = [far] * (n + 1)
        best[start] = 0
        changed = True
        while changed:
            changed = False
            for p, q in pairs:
                for x, y in ((p, q), (q, p)):
                    if best[x] + 1 < best[y]:
                        best[y] = best[x] + 1
                        changed = True
        return best

    one = counts(a)
    two = counts(b)
    total = one[b]
    out = []
    for i, (x, y) in enumerate(pairs):
        if total < far and (one[x] + 1 + two[y] == total or one[y] + 1 + two[x] == total):
            out.append(i + 1)
    print(len(out))
    if out:
        print(*out)


main()
