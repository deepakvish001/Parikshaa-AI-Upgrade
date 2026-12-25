import sys
from bisect import bisect_right


def rank_moves(before, after):
    n = len(before)
    old_sorted = sorted(before)
    new_sorted = sorted(after)
    up = 0
    down = 0
    for i in range(n):
        old = n - bisect_right(old_sorted, before[i]) + 1 + before[:i].count(before[i])
        new = n - bisect_right(new_sorted, after[i]) + 1 + after[:i].count(after[i])
        up += new < old  # viz: student
        down += new > old
    return up, down


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    before = [int(x) for x in data[1:n + 1]]
    after = [int(x) for x in data[n + 1:2 * n + 1]]
    print(*rank_moves(before, after))


main()
