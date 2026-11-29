import sys

# Wrong: compares the ticket cost of each single day with the pass, so a week of
# small days never buys a pass even when the whole week costs more than the pass.
data = sys.stdin.read().split()
n, c, p = int(data[0]), int(data[1]), int(data[2])
trips = [int(x) for x in data[3:3 + n]]
total, passes = 0, 0
for t in trips:
    if p < c * t:
        total += p
        passes += 1
    else:
        total += c * t
print(total, passes)
