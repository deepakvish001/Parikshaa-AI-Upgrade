import sys

# Brute force: work out every gap first, find the smallest gap, then pick the smallest value with that gap.
data = sys.stdin.read().split()
n, t = int(data[0]), int(data[1])
stops = [int(x) for x in data[2:2 + n]]
gaps = [abs(x - t) for x in stops]
smallest_gap = min(gaps)
print(min(stops[i] for i in range(n) if gaps[i] == smallest_gap))
