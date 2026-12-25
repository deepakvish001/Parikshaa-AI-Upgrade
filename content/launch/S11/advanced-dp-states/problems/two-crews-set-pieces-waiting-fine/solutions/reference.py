import sys


def least_fine(n, t, w):
    # piece i takes t[i] hours (twice that for trainees) and fines w[i] per hour. Return the smallest total.
    order = sorted(range(n), key=lambda i: t[i] / w[i])
    big = 10**18
    best = [0]
    total = 0
    for i in order:
        d, c = t[i], w[i]
        nxt = [big] * (total + d + 1)
        for a, v in enumerate(best):
            if v == big:
                continue
            senior = v + c * (a + d)
            if senior < nxt[a + d]:
                nxt[a + d] = senior
            trainee = v + c * 2 * (total - a + d)
            if trainee < nxt[a]:
                nxt[a] = trainee
        best = nxt
        total += d  # viz: piece
    return min(best)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(least_fine(n, data[1::2], data[2::2]))


main()
