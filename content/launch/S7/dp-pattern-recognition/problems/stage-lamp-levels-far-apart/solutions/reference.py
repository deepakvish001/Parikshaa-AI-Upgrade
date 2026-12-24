import sys


def count_shows(d, lo, hi):
    mod = 1000000007
    top = max(hi)
    ways = [0] * (top + 1)
    for v in range(lo[0], hi[0] + 1):
        ways[v] = 1
    for i in range(1, len(lo)):
        pre = [0] * (top + 1)
        run = 0
        for v in range(top + 1):
            run += ways[v]
            pre[v] = run % mod
        total = pre[top]
        cur = [0] * (top + 1)
        for v in range(lo[i], hi[i] + 1):
            if d == 0:
                value = total
            else:
                value = pre[v - d] if v >= d else 0
                if v + d <= top:
                    value += total - pre[v + d - 1]
            cur[v] = value % mod  # viz: level
        ways = cur
    return sum(ways) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    print(count_shows(d, data[2:2 * n + 2:2], data[3:2 * n + 2:2]))


main()
