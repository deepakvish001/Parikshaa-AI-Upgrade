import sys


def add_range(a, l, r, x):
    for i in range(l - 1, r):
        a[i] += x


# Wrong: starts lo and hi at 0. If every value is positive, lo stays 0;
# if every value is negative, hi stays 0.
def min_and_max(a):
    lo = 0
    hi = 0
    for v in a:
        if v < lo:
            lo = v
        if v > hi:
            hi = v
    return lo, hi


data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    add_range(a, l, r, x)
lo, hi = min_and_max(a)
print(" ".join(map(str, a)))
print(lo, hi)
