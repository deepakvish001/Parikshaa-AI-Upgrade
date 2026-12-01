import sys

# Bug: keys the map by ca - cb only. That counts the stretches with as many a as b, whatever
# the number of c, so it counts far too many.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
seen = {0: 1}
ca = cb = 0
ans = 0
for ch in s:
    if ch == "a":
        ca += 1
    elif ch == "b":
        cb += 1
    key = ca - cb
    ans += seen.get(key, 0)
    seen[key] = seen.get(key, 0) + 1
print(ans)
