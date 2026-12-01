import sys

# Plainly correct: for every minute t, count the bookings with s <= t < e. Keep the largest count;
# a later minute replaces it only when it is strictly larger.
data = sys.stdin.read().split()
n = int(data[0])
bs = [(int(data[1 + 2 * j]), int(data[2 + 2 * j])) for j in range(n)]
T = max(e for _, e in bs)
best, at = 0, 0
for t in range(T):
    rooms = sum(1 for s, e in bs if s <= t < e)
    if rooms > best:
        best, at = rooms, t
print(best, at)
