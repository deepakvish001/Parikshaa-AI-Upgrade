import sys

# Plainly correct: for every reading, add up the last k readings (or all of them) again
# from scratch. O(n * k), so it is only held to the small tests.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
lines = []
for i in range(n):
    start = max(0, i - k + 1)
    s = 0
    for j in range(start, i + 1):
        s += a[j]
    lines.append(str(s))
print("\n".join(lines))
