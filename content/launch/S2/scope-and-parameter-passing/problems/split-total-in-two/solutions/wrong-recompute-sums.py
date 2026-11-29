import sys


# Wrong (too slow): for every split k it adds up both parts again with loops.
# That is about n * n additions: 2.5 * 10^9 steps for n = 5 * 10^4.
def best_split(a):
    n = len(a)
    best_k = 1
    best_diff = 0
    for k in range(1, n):
        left = 0
        for i in range(k):
            left += a[i]
        right = 0
        for i in range(k, n):
            right += a[i]
        gap = abs(left - right)
        if k == 1 or gap < best_diff:
            best_k = k
            best_diff = gap
    return best_k, best_diff


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
k, d = best_split(a)
print(k, d)
