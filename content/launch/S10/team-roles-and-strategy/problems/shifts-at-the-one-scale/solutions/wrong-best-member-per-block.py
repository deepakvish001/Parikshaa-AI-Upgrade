import sys


def cheapest_shifts(t, k, h):
    # t[p][i]: minutes of member p for lot i+1. Return the smallest total, or -1.
    n = len(t[0])
    big = 10**15
    if k > n:
        return -1
    total = []
    for p in range(3):
        row = [0]
        for x in t[p]:
            row.append(row[-1] + x)
        total.append(row)
    cost, last, at = 0, -1, 0
    while at < n:
        stop = n if n - at < 2 * k else at + k
        block, who = min((total[p][stop] - total[p][at], p) for p in range(3))
        cost += block + (h if last >= 0 and who != last else 0)
        last, at = who, stop
    return cost
    end = [[big] * (n + 1) for _ in range(3)]
    for i in range(k, n + 1):
        j = i - k
        for p in range(3):
            fresh = total[p][i] - total[p][j]
            if j > 0:
                fresh += h + min(end[(p + 1) % 3][j], end[(p + 2) % 3][j])
            end[p][i] = min(end[p][i - 1] + t[p][i - 1], fresh)  # viz: shift
    best = min(end[0][n], end[1][n], end[2][n])
    return best if best < big else -1  # viz: done


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, h = data[:3]
    t = [data[3 + p * n:3 + (p + 1) * n] for p in range(3)]
    print(cheapest_shifts(t, k, h))


main()
