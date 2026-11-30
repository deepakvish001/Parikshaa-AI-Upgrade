import sys

# Bug: uses a set ("have I seen K - x?") where a count is needed. Each entry then adds at
# most 1, even when K - x appeared many times before. For 5 5 5 5 5 and K = 10 it prints 4
# instead of 10. A set answers "is there a pair?", not "how many pairs?".
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
seen = set()
pairs = 0
for j in range(n):
    x = int(data[2 + j])
    if k - x in seen:
        pairs += 1
    seen.add(x)
print(pairs)
