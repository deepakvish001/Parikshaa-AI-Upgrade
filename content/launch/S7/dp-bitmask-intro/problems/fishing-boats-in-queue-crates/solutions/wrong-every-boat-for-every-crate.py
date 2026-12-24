import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    w = d[2:2 + n]
    cap = d[2 + n:2 + n + k]
    load = [0] * k
    best = [k + 1]

    def go(i, high):
        if high >= best[0]:
            return
        if i == n:
            best[0] = high
            return
        for b in range(k):
            if load[b] + w[i] <= cap[b]:
                load[b] += w[i]
                go(i + 1, max(high, b + 1))
                load[b] -= w[i]

    go(0, 0)
    print(best[0] if best[0] <= k else -1)


main()
