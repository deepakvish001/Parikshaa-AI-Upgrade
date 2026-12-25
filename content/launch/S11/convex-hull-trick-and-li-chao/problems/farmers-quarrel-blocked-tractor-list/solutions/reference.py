import sys


def cheapest_allowed(n, q, fee, rate, h, banned):
    # Return a list with the answer for each farmer, -1 when nobody is allowed.
    hulls = [[] for _ in range(2 * n)]
    for i in sorted(range(n), key=lambda i: (-rate[i], fee[i])):
        m, b = rate[i], fee[i]
        node = i + n
        while node:
            hull = hulls[node]
            node >>= 1
            if hull and hull[-1][0] == m:
                continue
            while len(hull) > 1:
                m1, b1 = hull[-2]
                m2, b2 = hull[-1]
                if (b - b1) * (m1 - m2) > (b2 - b1) * (m1 - m):
                    break
                hull.pop()
            hull.append((m, b))
    pointer = [0] * (2 * n)
    best = [-1] * q
    for j in sorted(range(q), key=h.__getitem__):
        t = h[j]
        value = -1
        left = 0
        for stop in sorted(banned[j]) + [n + 1]:
            lo, hi = left + n, stop - 1 + n
            left = stop
            nodes = []
            while lo < hi:
                if lo & 1:
                    nodes.append(lo)
                    lo += 1
                if hi & 1:
                    hi -= 1
                    nodes.append(hi)
                lo >>= 1
                hi >>= 1
            for node in nodes:
                hull = hulls[node]
                k = pointer[node]
                m, b = hull[k]
                cost = m * t + b
                while k + 1 < len(hull):
                    m, b = hull[k + 1]
                    later = m * t + b
                    if later > cost:
                        break
                    cost = later
                    k += 1
                pointer[node] = k
                if value < 0 or cost < value:
                    value = cost
        best[j] = value  # viz: farmer
    return best


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, q = d[0], d[1]
    cut = 2 + 2 * n
    fee, rate = d[2:cut:2], d[3:cut:2]
    at = cut
    h, banned = [], []
    for _ in range(q):
        h.append(d[at])
        c = d[at + 1]
        banned.append(d[at + 2:at + 2 + c])
        at += 2 + c
    print(*cheapest_allowed(n, q, fee, rate, h, banned))


main()
