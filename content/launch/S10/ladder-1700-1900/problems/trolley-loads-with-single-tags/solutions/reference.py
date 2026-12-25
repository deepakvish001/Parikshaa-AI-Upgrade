import sys


def best_score(flight, K, F):
    n = len(flight)
    size = 1
    while size < n + 1:
        size *= 2
    low = -10**18
    top = [low] * (2 * size)
    lazy = [0] * (2 * size)

    def add(left, right, v):
        # add v to the positions left..right
        a = left + size
        b = right + size + 1
        ends = (a, b - 1)
        while a < b:
            if a & 1:
                top[a] += v
                lazy[a] += v
                a += 1
            if b & 1:
                b -= 1
                top[b] += v
                lazy[b] += v
            a >>= 1
            b >>= 1
        for node in ends:
            node >>= 1
            while node:
                x = top[2 * node]
                y = top[2 * node + 1]
                top[node] = (x if x > y else y) + lazy[node]
                node >>= 1

    def largest(left, right):
        a = left + size
        b = right + size
        x = top[a]
        y = top[b]
        while a >> 1 != b >> 1:
            if not a & 1 and top[a + 1] > x:
                x = top[a + 1]
            if b & 1 and top[b - 1] > y:
                y = top[b - 1]
            a >>= 1
            b >>= 1
            x += lazy[a]
            y += lazy[b]
        x = max(x, y)
        a >>= 1
        while a:
            x += lazy[a]
            a >>= 1
        return x

    last = [0] * (n + 1)
    before = [0] * (n + 1)
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        c = flight[i - 1]
        leaf = size + i - 1
        value = dp[i - 1]
        node = leaf
        while node > 1:
            node >>= 1
            value -= lazy[node]
        top[leaf] = value
        add(i - 1, i - 1, 0)
        p, pp = last[c], before[c]
        add(p, i - 1, 1)
        if p:
            add(pp, p - 1, -1)
        before[c], last[c] = p, i
        dp[i] = largest(max(0, i - K), i - 1) - F  # viz: bag
    return dp[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, F = data[0], data[1], data[2]
    print(best_score(data[3:], K, F))


main()
