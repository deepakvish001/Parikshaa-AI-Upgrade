import sys

# Brute force: put all trains in one list and sort it by (arrival, line), with the
# main line as 0 so it wins ties; then let them use the platform in that order.
data = sys.stdin.read().split()
n, m, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
trains = [(int(data[4 + i]), 0, i) for i in range(n)] + [(int(data[4 + n + j]), 1, j) for j in range(m)]
trains.sort()
free = 0
waited = 0
total = 0
for arrive, line, _ in trains:
    start = max(arrive, free)
    if start > arrive:
        waited += 1
        total += start - arrive
    free = start + (a if line == 0 else b)
print(waited, total)
