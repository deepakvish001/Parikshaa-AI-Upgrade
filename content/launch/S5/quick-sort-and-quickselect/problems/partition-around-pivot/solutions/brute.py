import sys

# Brute force: Python's sort is stable, so sorting by the group number (0 for < x, 1 for == x, 2 for > x)
# keeps the original order inside every group.
data = sys.stdin.read().split()
n, x = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]


def group(v):
    return 0 if v < x else (1 if v == x else 2)


res = sorted(a, key=group)
cnt = [sum(1 for v in a if group(v) == g) for g in range(3)]
print(" ".join(map(str, res)))
print(" ".join(map(str, cnt)))
