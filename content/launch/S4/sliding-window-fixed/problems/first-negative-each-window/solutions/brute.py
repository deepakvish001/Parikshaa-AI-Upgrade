import sys

# Plainly correct: for every window, walk it from the left and stop at the first loss.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for start in range(n - k + 1):
    first = 0
    for j in range(start, start + k):
        if a[j] < 0:
            first = a[j]
            break
    out.append(first)
print(" ".join(map(str, out)))
