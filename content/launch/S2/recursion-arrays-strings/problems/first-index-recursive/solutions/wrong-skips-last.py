import sys

sys.setrecursionlimit(20000)


# Wrong: the base case stops one step early (at i == n - 1) and never looks at
# the last value, so an x that is only at the end comes out as -1.
def first_index(a, i, x):
    if i >= len(a) - 1:
        return -1
    if a[i] == x:
        return i
    return first_index(a, i + 1, x)


data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
q = int(data[1 + n])
print("\n".join(str(first_index(a, 0, int(x))) for x in data[2 + n:2 + n + q]))
