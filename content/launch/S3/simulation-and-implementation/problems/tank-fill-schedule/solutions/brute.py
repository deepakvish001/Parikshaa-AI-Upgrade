import sys

# Plainly correct and slow: never sort. Each round, scan the whole log for the
# unused event with the smallest time (the earliest line on a tie), apply it with
# min/max, and mark it used. O(n^2), only for small tests.
data = sys.stdin.read().split()
n, cap, level = int(data[0]), int(data[1]), int(data[2])
log = []
for i in range(n):
    log.append((int(data[3 + 3 * i]), data[4 + 3 * i], int(data[5 + 3 * i])))
used = [False] * n
spilled = 0
lines = []
for _ in range(n):
    pick = -1
    for i in range(n):
        if not used[i] and (pick == -1 or log[i][0] < log[pick][0]):
            pick = i
    used[pick] = True
    t, kind, v = log[pick]
    if kind == "IN":
        spilled += max(0, level + v - cap)
        level = min(cap, level + v)
    else:
        level = max(0, level - v)
    lines.append(str(level))
lines.append(str(spilled))
print("\n".join(lines))
