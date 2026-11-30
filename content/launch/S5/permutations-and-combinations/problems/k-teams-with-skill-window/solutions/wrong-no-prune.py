import sys

sys.setrecursionlimit(10000)


# Slow: the plain combination search with no pruning at all. It builds every one of the
# C(n, k) teams and checks the total at the end: correct, but C(40, 8) is about 7.7 * 10^7.
def count_teams(a, start, need, total, low, high):
    if need == 0:
        return 1 if low <= total <= high else 0
    count = 0
    for i in range(start, len(a) - need + 1):
        count += count_teams(a, i + 1, need - 1, total + a[i], low, high)
    return count


data = sys.stdin.buffer.read().split()
n, k, low, high = int(data[0]), int(data[1]), int(data[2]), int(data[3])
a = [int(x) for x in data[4:4 + n]]
print(count_teams(a, 0, k, 0, low, high))
