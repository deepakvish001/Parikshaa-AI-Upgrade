import sys

# Plainly correct: really do the crane's swaps. Keep swapping a[i] and a[i + k] whenever the
# heavier wagon stands in front, until no such pair is left (a bubble sort inside every group).
# Then the line is as sorted as the crane can make it; check it.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    changed = True
    while changed:
        changed = False
        for i in range(n - k):
            if a[i] > a[i + k]:
                a[i], a[i + k] = a[i + k], a[i]
                changed = True
    print("YES" if all(a[i] <= a[i + 1] for i in range(n - 1)) else "NO")
