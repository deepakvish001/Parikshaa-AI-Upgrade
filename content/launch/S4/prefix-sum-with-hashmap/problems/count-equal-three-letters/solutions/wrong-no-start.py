import sys

# Bug: starts the map empty, without the empty prefix (0, 0). Tied stretches that begin at the
# first letter are never counted.
data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
seen = {}
ca = cb = cc = 0
ans = 0
for ch in s:
    if ch == "a":
        ca += 1
    elif ch == "b":
        cb += 1
    else:
        cc += 1
    key = (ca - cb, cb - cc)
    ans += seen.get(key, 0)
    seen[key] = seen.get(key, 0) + 1
print(ans)
