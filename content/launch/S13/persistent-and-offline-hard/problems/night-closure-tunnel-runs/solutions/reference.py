import sys


def count_runs(n, k, tunnels):
    # tunnels[i - 1] = (a, b) of tunnel i. Return the number of safe runs.
    m = len(tunnels)

    def useful(order):
        # the tunnels that join two groups when they are opened one by one in this order
        up = list(range(n + 1))
        good = [False] * (m + 1)
        for i in order:
            a, b = tunnels[i - 1]
            while up[a] != a:
                up[a] = up[up[a]]
                a = up[a]
            while up[b] != b:
                up[b] = up[up[b]]
                b = up[b]
            if a != b:
                up[a] = b
                good[i] = True
        return good

    front = useful(range(1, m + 1))
    back = useful(range(m, 0, -1))
    if n - sum(front) > k:
        return 0
    up = list(range(n + 1))
    many = [1] * (n + 1)
    hung = []
    limit = n - k  # at most k groups means at least this many joins

    def join(i):
        a, b = tunnels[i - 1]
        while up[a] != a:
            a = up[a]
        while up[b] != b:
            b = up[b]
        if a != b:
            if many[a] > many[b]:
                a, b = b, a
            up[a] = b
            many[b] += many[a]
            hung.append(a)

    def undo(mark):
        while len(hung) > mark:
            a = hung.pop()
            many[up[a]] -= many[a]
            up[a] = a

    total = 0

    def solve(lo, hi, last):
        # open now: the tunnels before lo and after last; no l in lo..hi has a safe r above last
        nonlocal total
        if lo > hi:
            return
        if len(hung) >= limit:
            total += (hi - lo + 1) * (2 * last - lo - hi + 2) // 2
            return
        mark = len(hung)
        mid = (lo + hi) // 2
        for i in range(lo, mid):
            if front[i]:
                join(i)
        r = last
        while len(hung) < limit:
            if back[r]:
                join(r)
            r -= 1
        total += r - mid + 1  # viz: best
        undo(mark)
        for i in range(r + 1, last + 1):
            if back[i]:
                join(i)
        solve(lo, mid - 1, r)
        undo(mark)
        for i in range(lo, mid + 1):
            if front[i]:
                join(i)
        solve(mid + 1, hi, last)
        undo(mark)

    solve(1, m, m)
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, k = data[:3]
    print(count_runs(n, k, list(zip(data[3::2], data[4::2]))))


main()
