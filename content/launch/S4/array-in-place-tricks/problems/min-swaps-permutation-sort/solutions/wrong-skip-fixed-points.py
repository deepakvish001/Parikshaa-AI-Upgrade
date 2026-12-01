import sys

# Walks the cycles correctly but only counts a cycle when its length is at least 2, so passengers that
# are already in place are not counted as cycles of length 1. Then n - cycles is too big by the
# number of passengers already in place.
data = sys.stdin.buffer.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
seen = [False] * n
cycles = 0
for i in range(n):
    if seen[i] or p[i] == i + 1:
        continue
    j = i
    while not seen[j]:
        seen[j] = True
        j = p[j] - 1
    cycles += 1
print(n - cycles)
