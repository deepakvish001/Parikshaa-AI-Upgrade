import sys

# Mistake: sorts the start minutes and counts how many bookings have started, but never lets a
# booking end. The count only grows, so it always prints n and the latest start minute.
data = sys.stdin.buffer.read().split()
n = int(data[0])
starts = sorted(int(data[1 + 2 * j]) for j in range(n))
best, at = 0, 0
for i, s in enumerate(starts):
    started = i + 1
    if started > best:
        best, at = started, s
print(best, at)
