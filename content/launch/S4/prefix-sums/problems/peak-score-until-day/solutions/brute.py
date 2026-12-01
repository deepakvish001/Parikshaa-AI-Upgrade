import sys

# Plainly correct: for each question walk days 1..r, keep the running total, and take the
# largest total seen at the end of a day.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
for j in range(q):
    r = int(data[2 + n + j])
    total = 0
    best = None
    for d in range(r):
        total += a[d]
        if best is None or total > best:
            best = total
    print(best)
