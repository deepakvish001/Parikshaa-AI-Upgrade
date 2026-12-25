import sys


def min_cost(n, t, w, f):
    order = sorted(range(n), key=lambda i: t[i] / w[i])
    huge = 10**18
    total = sum(t)
    best = [0] + [huge] * total
    used = 0
    for i in order:
        a, b, c = t[i], w[i], f[i]
        used += a
        for hour in range(used, a - 1, -1):
            keep = best[hour - a] + b * hour
            send = best[hour] + c
            best[hour] = keep if keep < send else send
        for hour in range(a):
            best[hour] += c  # viz: order
    return min(best)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(min_cost(n, data[1::3], data[2::3], data[3::3]))


main()
