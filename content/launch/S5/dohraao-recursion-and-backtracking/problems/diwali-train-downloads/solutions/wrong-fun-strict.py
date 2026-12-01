import sys


# Wrong: counts a set only when its fun is strictly more than the need (fun > need),
# so sets with exactly enough fun, and the empty set when the need is 0, are missed.
def count_sets(i, size, fun):
    if size > cap:
        return 0
    if i == n:
        return 1 if fun > need else 0
    return count_sets(i + 1, size + s[i], fun + f[i]) + count_sets(i + 1, size, fun)


data = sys.stdin.read().split()
n, cap, need = int(data[0]), int(data[1]), int(data[2])
s = [int(x) for x in data[3:3 + n]]
f = [int(x) for x in data[3 + n:3 + 2 * n]]
print(count_sets(0, 0, 0))
