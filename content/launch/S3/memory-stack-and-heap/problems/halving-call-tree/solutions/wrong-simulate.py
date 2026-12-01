import sys

# Bug (too slow): really makes every call. f(n) makes 2^(b+1) - 1 calls, which is about
# 2.3 * 10^18 for n = 10^18: no computer finishes that.
calls = 0
deepest = 0


def f(n, depth):
    global calls, deepest
    calls += 1
    deepest = max(deepest, depth)
    if n == 0:
        return
    f(n // 2, depth + 1)
    f(n // 2, depth + 1)


data = sys.stdin.read().split()
t = int(data[0])
lines = []
for i in range(t):
    calls = 0
    deepest = 0
    f(int(data[1 + i]), 1)
    lines.append(f"{calls} {deepest}")
print("\n".join(lines))
