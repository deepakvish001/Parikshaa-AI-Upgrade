import sys

# Brute force: every valid piece length divides the first rod. Walk the divisor
# pairs of the first rod and keep the biggest one that divides every rod.
data = sys.stdin.read().split()
n = int(data[0])
rods = [int(x) for x in data[1:1 + n]]
first = rods[0]
best = 1
i = 1
while i * i <= first:
    if first % i == 0:
        for d in (i, first // i):
            if d > best and all(r % d == 0 for r in rods):
                best = d
    i += 1
print(best)
