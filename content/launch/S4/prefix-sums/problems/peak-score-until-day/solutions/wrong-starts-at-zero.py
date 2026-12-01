import sys

# Bug: starts the best at 0, which is like counting the score before day 1 (T[0] = 0) as a day.
# When every running total up to r is negative, it prints 0 instead of the largest of them.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
best = [0] * (n + 1)
total = 0
for i in range(1, n + 1):
    total += int(data[1 + i])
    best[i] = max(best[i - 1], total)
out = [str(best[int(data[2 + n + j])]) for j in range(q)]
sys.stdout.write("\n".join(out) + "\n")
