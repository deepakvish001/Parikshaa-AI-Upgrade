import sys

# The plainest idea: for every code in either box, from small to large, count it in both boxes again.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
ans = "YES"
for v in sorted(set(a) | set(b)):
    if a.count(v) != b.count(v):
        ans = f"NO {v}"
        break
print(ans)
