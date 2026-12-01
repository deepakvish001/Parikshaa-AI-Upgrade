import sys

# Bug: thinks a string must contain both letters, so it answers NO whenever x or y is 0.
# But 1 letter alone ("a" or "b") has no neighbours at all: x = 0, y = 1 is YES.
data = sys.stdin.buffer.read().split()
t = int(data[0])
res = []
for k in range(t):
    x, y = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    if x == 0 or y == 0 or abs(x - y) > 1:
        res.append("NO")
        continue
    first, second = ("a", "b") if x >= y else ("b", "a")
    n = x + y
    res.append("YES")
    res.append((first + second) * (n // 2) + (first if n % 2 else ""))
sys.stdout.write("\n".join(res) + "\n")
