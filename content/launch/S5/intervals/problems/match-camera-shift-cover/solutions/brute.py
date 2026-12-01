import sys

# Brute force: the same farthest-reach rule, but with no sort. Every round scans all the
# shifts again for the farthest one that starts at or before cur. O(n * answer).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, T = int(data[pos]), int(data[pos + 1])
    pos += 2
    shifts = []
    for _ in range(n):
        shifts.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    cur, count, ans = 0, 0, None
    while cur < T:
        reach = cur
        for l, r in shifts:
            if l <= cur and r > reach:
                reach = r
        if reach == cur:
            ans = -1
            break
        cur = reach
        count += 1
    out.append(str(count if ans is None else ans))
print("\n".join(out))
