import sys

# Plainly correct: try cancelling each booking in turn. Mark the days of all the other bookings
# in a fresh list and count the marked days. Keep the best count.
data = sys.stdin.read().split()
D, n = int(data[0]), int(data[1])
books = [(int(data[2 + 2 * k]), int(data[3 + 2 * k])) for k in range(n)]
best = 0
for skip in range(n):
    used = [False] * (D + 1)
    for k in range(n):
        if k == skip:
            continue
        l, r = books[k]
        for day in range(l, r + 1):
            used[day] = True
    best = max(best, sum(used))
print(best)
