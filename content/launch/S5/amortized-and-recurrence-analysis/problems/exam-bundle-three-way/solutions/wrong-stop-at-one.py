import sys

sys.setrecursionlimit(10000)
memo = {}


def work(n):
    # Bug: treats a bundle of 1 sheet like an empty bundle and returns 0,
    # but a bundle of 1 sheet still costs 1 minute.
    if n <= 1:
        return 0
    if n in memo:
        return memo[n]
    res = n + work(n // 2) + work(n // 3) + work(n // 6)
    memo[n] = res
    return res


data = sys.stdin.buffer.read().split()
t = int(data[0])
print("\n".join(str(work(int(data[1 + q]))) for q in range(t)))
