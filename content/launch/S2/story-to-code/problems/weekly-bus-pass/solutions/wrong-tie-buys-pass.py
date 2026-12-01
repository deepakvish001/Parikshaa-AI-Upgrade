import sys

# Wrong: buys a pass when the pass costs the same as the tickets (p <= c * trips),
# so the total is right but the number of pass weeks is too big on a tie.
data = sys.stdin.read().split()
n, c, p = int(data[0]), int(data[1]), int(data[2])
trips = [int(x) for x in data[3:3 + n]]
total, passes = 0, 0
for start in range(0, n, 7):
    ticket = c * sum(trips[start:start + 7])
    if p <= ticket:
        total += p
        passes += 1
    else:
        total += ticket
print(total, passes)
