import sys

# Plainly correct: try the ends r = 1, 2, ... in order. For each end, walk the start l from r
# down to 1 with a running total. The first hit is the earliest end, and walking down from r
# makes it the shortest stretch for that end.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [0] + [int(x) for x in data[2:2 + n]]
for r in range(1, n + 1):
    total = 0
    for l in range(r, 0, -1):
        total += a[l]
        if total == k:
            print(l, r)
            sys.exit(0)
print(-1)
