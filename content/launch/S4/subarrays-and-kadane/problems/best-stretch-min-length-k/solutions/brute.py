import sys

# Plainly correct: try every start day and every end day at least k - 1 days later, with a
# running sum, and keep the largest total. O(n^2).
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
best = None
for s in range(n):
    run = 0
    for e in range(s, n):
        run += p[e]
        if e - s + 1 >= k and (best is None or run > best):
            best = run
print(best)
