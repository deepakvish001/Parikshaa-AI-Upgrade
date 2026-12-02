import sys

# Mistake: prints the first code it meets whose counts differ (codes of A first, in the order they
# appear), not the smallest such code.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
diff = {}
for x in data[2:2 + n]:
    diff[int(x)] = diff.get(int(x), 0) + 1
for y in data[2 + n:2 + n + m]:
    diff[int(y)] = diff.get(int(y), 0) - 1
ans = "YES"
for v, d in diff.items():
    if d != 0:
        ans = f"NO {v}"
        break
print(ans)
