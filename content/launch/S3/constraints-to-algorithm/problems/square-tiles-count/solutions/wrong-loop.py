import sys

# Bug: counts the sizes one by one. For n = 10^18 that is 10^9 steps for a single query.
data = sys.stdin.buffer.read().split()
t = int(data[0])
lines = []
for i in range(t):
    n = int(data[1 + i])
    k = 1
    count = 0
    while k * k <= n:
        count += 1
        k += 1
    lines.append(str(count))
sys.stdout.write("\n".join(lines) + "\n")
