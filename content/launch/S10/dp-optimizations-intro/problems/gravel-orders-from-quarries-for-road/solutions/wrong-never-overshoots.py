import sys


def cheapest_gravel(n, W, lo, hi, fee, rate):
    inf = 10**18
    dp = [0] + [inf] * W
    for i in range(n):
        a, b, f, r = lo[i], hi[i], fee[i], rate[i]
        new = dp[:]
        key = [dp[u] - r * u for u in range(W + 1)]
        q = deque()
        for w in range(a, W):
            v = key[w - a]
            while q and key[q[-1]] >= v:
                q.pop()
            q.append(w - a)
            if q[0] < w - b:
                q.popleft()
            u = q[0]
            new[w] = min(new[w], key[u] + f + r * w)  # viz: take
        for u in range(max(0, W - b), W + 1):
            x = W - u
            if x < a:
                continue
            price = dp[u] + f + r * x
            if price < new[W]:
                new[W] = price
        dp = new
    return dp[W] if dp[W] < inf else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    print(cheapest_gravel(n, W, data[2::4], data[3::4], data[4::4], data[5::4]))


from collections import deque
main()
