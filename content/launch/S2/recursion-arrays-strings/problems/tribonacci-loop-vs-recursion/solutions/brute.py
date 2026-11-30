import sys

# Simplest check: walk T(0), T(1), ... with exact big integers, then take % at the end.
MOD = 1000000007
data = sys.stdin.read().split()
t = int(data[0])
ns = [int(x) for x in data[1:1 + t]]
# Keep only the last three exact values (storing every one would use far too much memory).
want = set(ns)
ans = {}
a, b, c = 0, 1, 1
for i in range(max(ns) + 1):
    if i in want:
        ans[i] = a % MOD
    a, b, c = b, c, a + b + c
print("\n".join(str(ans[n]) for n in ns))
