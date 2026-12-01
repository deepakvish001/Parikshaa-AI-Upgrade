import sys

# Brute force: for every minute of the day, count the trains that are at the station.
data = sys.stdin.read().split()
n = int(data[0])
trains = []
for k in range(n):
    a, d = data[1 + 2 * k], data[2 + 2 * k]
    trains.append((int(a[:2]) * 60 + int(a[3:]), int(d[:2]) * 60 + int(d[3:])))
best = 0
for m in range(1440):
    here = sum(1 for a, d in trains if a <= m < d)
    best = max(best, here)
print(best)
