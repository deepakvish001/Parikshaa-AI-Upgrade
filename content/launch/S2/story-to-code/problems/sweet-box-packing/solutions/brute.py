import sys

# Brute force: a general greedy packer. Go through the box sizes from the biggest,
# put as many full boxes of that size as fit, and pass what is left to the next size.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for x in data[1:1 + t]:
    left = int(x)
    counts = []
    for size in [12, 6, 1]:
        counts.append(left // size)
        left -= counts[-1] * size
    out.append(" ".join(map(str, counts + [sum(counts)])))
print("\n".join(out))
