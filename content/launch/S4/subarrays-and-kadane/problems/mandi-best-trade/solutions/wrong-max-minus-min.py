import sys

# Mistake: highest price minus lowest price over all days. It ignores the order of the days,
# so it happily "buys" on a day after the selling day.
data = sys.stdin.buffer.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
print(max(p) - min(p))
