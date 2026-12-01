import sys


# Slow: for every pillar, walk left and right to find the tallest pillar on each side.
# Correct, but O(n^2): about 10^10 steps for 10^5 pillars.
def trapped_water(h):
    n = len(h)
    total = 0
    for i in range(n):
        left_max = 0
        for j in range(i, -1, -1):
            if h[j] > left_max:
                left_max = h[j]
        right_max = 0
        for j in range(i, n):
            if h[j] > right_max:
                right_max = h[j]
        total += min(left_max, right_max) - h[i]
    return total


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    h = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(str(trapped_water(h)))
print("\n".join(out))
