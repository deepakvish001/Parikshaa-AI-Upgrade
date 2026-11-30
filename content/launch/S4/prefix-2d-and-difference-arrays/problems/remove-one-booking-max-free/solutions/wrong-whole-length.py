import sys

# Bug: thinks cancelling a booking frees all r - l + 1 of its days. It subtracts the shortest
# booking, but days shared with another booking stay booked, so it frees too much.
data = sys.stdin.buffer.read().split()
D, n = int(data[0]), int(data[1])
d = [0] * (D + 2)
shortest = D
for k in range(n):
    l, r = int(data[2 + 2 * k]), int(data[3 + 2 * k])
    d[l] += 1
    d[r + 1] -= 1
    shortest = min(shortest, r - l + 1)
cover = booked = 0
for day in range(1, D + 1):
    cover += d[day]
    if cover > 0:
        booked += 1
print(booked - shortest)
