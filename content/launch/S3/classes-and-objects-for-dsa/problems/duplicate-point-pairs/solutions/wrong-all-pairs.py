import sys

# Bug: checks every pair i < j. Correct, but n = 2 * 10^5 means about 2 * 10^10 pairs.
data = sys.stdin.buffer.read().split()
n = int(data[0])
pts = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
pairs = 0
for i in range(n):
    p = pts[i]
    for j in range(i + 1, n):
        if pts[j] == p:
            pairs += 1
print(pairs)
