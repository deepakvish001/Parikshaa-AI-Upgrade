import sys

# Brute force: walk the slabs like the story does. Take as many of the remaining units
# as the slab can hold, charge them at the slab's rate, and move to the next slab.
data = sys.stdin.read().split()
n = int(data[0])
slabs = [(100, 3), (200, 5), (10**18, 8)]
out = []
for x in data[1:1 + n]:
    left = int(x)
    bill = 50
    for size, rate in slabs:
        take = size if left > size else left
        bill += take * rate
        left -= take
    out.append(str(bill))
print(" ".join(out))
