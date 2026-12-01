import sys

sys.setrecursionlimit(10000)


# Wrong: has one prune, with the bound in the wrong direction. It stops when even the
# STRONGEST players left would push the total above high, but that only says the
# strongest choice is too much; a cheaper choice could still fit. Good teams are lost.
def count_teams(a, pre, start, need, total, low, high):
    n = len(a)
    if need == 0:
        return 1 if low <= total <= high else 0
    if total + pre[n] - pre[n - need] > high:
        return 0
    count = 0
    for i in range(start, n - need + 1):
        count += count_teams(a, pre, i + 1, need - 1, total + a[i], low, high)
    return count


data = sys.stdin.buffer.read().split()
n, k, low, high = int(data[0]), int(data[1]), int(data[2]), int(data[3])
a = sorted(int(x) for x in data[4:4 + n])
pre = [0]
for x in a:
    pre.append(pre[-1] + x)
print(count_teams(a, pre, 0, k, 0, low, high))
