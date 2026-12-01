import sys

# For every position where a roof starts or ends, look at every roof and take the highest one that
# covers [x, next x). Print a point whenever that height changes. O(n^2), small inputs only.
data = sys.stdin.read().split()
n = int(data[0])
tents = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])) for i in range(n)]
xs = sorted(set([t[0] for t in tents] + [t[1] for t in tents]))
out = []
prev = 0
for x in xs:
    cur = 0
    for l, r, h in tents:
        if l <= x < r:
            cur = max(cur, h)
    if cur != prev:
        out.append((x, cur))
        prev = cur
print(len(out))
for x, h in out:
    print(x, h)
