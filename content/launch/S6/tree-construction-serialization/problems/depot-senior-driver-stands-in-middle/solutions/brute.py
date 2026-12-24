import sys


sys.setrecursionlimit(10000)
data = [int(x) for x in sys.stdin.read().split()]
n = data[0]
years = data[1:]
boss = [0] * n


def solve(lo, hi, above):
    if lo > hi:
        return
    top = max(years[lo : hi + 1])
    seats = [i for i in range(lo, hi + 1) if years[i] == top]
    head = seats[(len(seats) - 1) // 2]
    boss[head] = above
    solve(lo, head - 1, head + 1)
    solve(head + 1, hi, head + 1)


solve(0, n - 1, 0)
print(*boss)
