import sys


def least_cost(n, m, x, w, g, c):
    # farms x[0..n-1], w[0..n-1]; godowns g[0..m-1], c[0..m-1]. Return the smallest total cost.
    load = [0] * (n + 1)
    for i in range(n):
        load[i + 1] = load[i] + w[i]
    big = 10**18
    dp = [0] + [big] * n
    for k in range(m):
        cart = [0] * (n + 1)
        for i in range(n):
            cart[i + 1] = cart[i] + w[i] * abs(x[i] - g[k])
        base = [dp[p] - cart[p] for p in range(n + 1)]
        room = c[k]
        new = [0] * (n + 1)
        stack = [(0, n, 0, n)]
        while stack:
            lo, hi, first, last = stack.pop()
            if lo > hi:
                continue
            mid = (lo + hi) // 2
            best, pick = None, first
            full = load[mid] - room
            for p in range(first, min(mid - 1, last) + 1):
                over = full - load[p]
                value = base[p] + over * over if over > 0 else base[p]
                if best is None or value < best:
                    best, pick = value, p
            new[mid] = big if best is None else best + cart[mid]
            stack.append((mid + 1, hi, pick, last))
            stack.append((lo, mid - 1, first, pick))
        dp = new
    return dp[n]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m = data[0], data[1]
    farms = data[2:2 + 2 * n]
    godowns = data[2 + 2 * n:]
    print(least_cost(n, m, farms[0::2], farms[1::2], godowns[0::2], godowns[1::2]))


main()
