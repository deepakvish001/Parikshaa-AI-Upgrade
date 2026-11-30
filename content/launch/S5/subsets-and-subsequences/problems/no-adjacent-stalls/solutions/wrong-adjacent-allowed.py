import sys

sys.setrecursionlimit(10000)


# Wrong: after picking stall i it moves on to i + 1, like the plain pick/not-pick tree, so two
# neighbouring stalls can both get a show. It counts every subset with enough footfall.
def count_ways(i, need):
    if i == n:
        return 1 if need <= 0 else 0
    return count_ways(i + 1, need) + count_ways(i + 1, need - a[i])


data = sys.stdin.buffer.read().split()
n, s = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
print(count_ways(0, s))
