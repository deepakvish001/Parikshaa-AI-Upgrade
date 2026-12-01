import sys

# Check without the slow recursion: build fib with a loop, then use calls(n) = 2 * fib(n + 1) - 1.
# (calls(n) = 1 + calls(n - 1) + calls(n - 2) with calls(0) = calls(1) = 1 grows exactly like that.)
data = sys.stdin.read().split()
t = int(data[0])
f = [0, 1]
while len(f) < 40:
    f.append(f[-1] + f[-2])
out = []
for k in range(t):
    n = int(data[1 + k])
    out.append(f"{f[n]} {2 * f[n + 1] - 1}")
print("\n".join(out))
