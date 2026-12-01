import sys

# Bug: a pattern that fits both samples. It thinks "every winner needs at least 1 rupee,
# so s >= n is enough", and then gives 1, 2, ..., n-1 and the rest. For n = 4, s = 9 it
# prints 1 2 3 3: 2 winners get the same amount (the right answer is -1).
data = sys.stdin.buffer.read().split()
t = int(data[0])
res = []
for k in range(t):
    n, s = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    if s < n:
        res.append("-1")
    else:
        vals = list(range(1, n)) + [s - n * (n - 1) // 2]
        res.append(" ".join(map(str, vals)))
sys.stdout.write("\n".join(res) + "\n")
