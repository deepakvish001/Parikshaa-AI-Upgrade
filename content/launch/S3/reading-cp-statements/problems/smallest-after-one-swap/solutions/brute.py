import sys

# Plainly correct: the answer is the smallest of s itself (0 swaps) and every string
# made by swapping 1 pair of positions i < j. Python compares strings lexicographically.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    s = data[pos + 1]
    pos += 2
    best = s
    for i in range(n):
        for j in range(i + 1, n):
            c = list(s)
            c[i], c[j] = c[j], c[i]
            best = min(best, "".join(c))
    lines.append(best)
print("\n".join(lines))
