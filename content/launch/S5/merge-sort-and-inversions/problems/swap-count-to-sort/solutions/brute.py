import sys

# Brute force: bubble sort that really swaps neighbours, once to sort shortest first and once tallest first,
# swapping only when the two neighbours are in the wrong order (never equal heights). O(n^2) per line.


def bubble_swaps(h, wrong):
    h = h[:]
    swaps = 0
    for end in range(len(h) - 1, 0, -1):
        for k in range(end):
            if wrong(h[k], h[k + 1]):
                h[k], h[k + 1] = h[k + 1], h[k]
                swaps += 1
    return swaps


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    h = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    up = bubble_swaps(h, lambda x, y: x > y)
    down = bubble_swaps(h, lambda x, y: x < y)
    out.append(f"{up} {down}")
print("\n".join(out))
