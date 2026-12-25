import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t, w, p = data[1::3], data[2::3], data[3::3]
    best = [None] * (1 << n)
    best[0] = 0
    spent = [sum(t[i] for i in range(n) if mask >> i & 1) for mask in range(1 << n)]
    for mask in range(1 << n):
        if best[mask] is None:
            continue
        for i in range(n):
            if not mask >> i & 1 and (p[i] == 0 or mask >> (p[i] - 1) & 1):
                new = mask | 1 << i
                value = best[mask] + w[i] * spent[new]
                if best[new] is None or value < best[new]:
                    best[new] = value
    print(best[-1])


main()
