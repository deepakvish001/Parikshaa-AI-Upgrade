import sys

# Wrong: counts the rows as n // k, so when n is not a multiple of k the last short row is never printed.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
heights = [int(x) for x in data[2:2 + n]]
answer = []
for r in range(n // k):
    best = heights[r * k]
    for j in range(r * k + 1, r * k + k):
        if heights[j] > best:
            best = heights[j]
    answer.append(str(best))
print(" ".join(answer))
