import sys


def diesel_bill(n, need, price, fee, keep):
    # The four lists are indexed from 0. Return the smallest total cost.
    total = []
    litres = 0
    for d in need:
        litres += d
        total.append(litres)
    slope = [0] * (4 * n)
    base = [None] * (4 * n)
    dp = kept = weighted = before = 0
    for i in range(n):
        m = price[i] - kept
        c = dp + fee[i] - m * before - weighted
        node, lo, hi = 1, 0, n - 1
        while True:
            if base[node] is None:
                slope[node], base[node] = m, c  # viz: line
                break
            mid = (lo + hi) // 2
            if m * total[mid] + c < slope[node] * total[mid] + base[node]:
                slope[node], base[node], m, c = m, c, slope[node], base[node]
            if lo == hi:
                break
            if m * total[lo] + c < slope[node] * total[lo] + base[node]:
                node, hi = 2 * node, mid
            else:
                node, lo = 2 * node + 1, mid + 1
        weighted += need[i] * kept
        before = total[i]
        node, lo, hi = 1, 0, n - 1
        best = None
        while base[node] is not None:
            value = slope[node] * before + base[node]
            if best is None or value < best:
                best = value
            if lo == hi:
                break
            mid = (lo + hi) // 2
            if i <= mid:
                node, hi = 2 * node, mid
            else:
                node, lo = 2 * node + 1, mid + 1
        cost = best + weighted
        dp = min(dp, cost) if need[i] == 0 else cost  # viz: day
        kept += keep[i]
    return dp


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need, price, fee, keep = ([int(v) for v in data[1 + k::4]] for k in range(4))
    print(diesel_bill(n, need, price, fee, keep))


main()
