import sys


def repair_plans(a, b):
    mod = 1000000007
    m = len(b)
    cost = list(range(m + 1))
    ways = [1] * (m + 1)
    for i in range(1, len(a) + 1):
        x = a[i - 1]
        dc, dw = cost[0], ways[0]
        cost[0] = i
        for j in range(1, m + 1):
            uc, uw = cost[j], ways[j]
            best = dc + (x != b[j - 1])
            count = dw
            if x == b[j - 1]:
                cost[j], ways[j] = best, count
                dc, dw = uc, uw
                continue
            if uc + 1 < best:
                best, count = uc + 1, uw
            elif uc + 1 == best:
                count += uw
            left = cost[j - 1] + 1
            if left < best:
                best, count = left, ways[j - 1]
            elif left == best:
                count += ways[j - 1]
            cost[j] = best
            ways[j] = count % mod
            dc, dw = uc, uw
        low, many = cost[m], ways[m]  # viz: row
    return cost[m], ways[m]


def main():
    a, b = sys.stdin.read().split()
    print(*repair_plans(a, b))


main()
