import sys

# Brute force: no index arithmetic at all. Walk the prices and keep a separate
# counter that starts at 1 and goes up by one for every item.
data = sys.stdin.read().split()
n = int(data[0])
prices = [int(x) for x in data[1:1 + n]]
lines = []
number = 1
for p in prices:
    lines.append(str(number) + ": " + str(p))
    number += 1
print("\n".join(lines))
