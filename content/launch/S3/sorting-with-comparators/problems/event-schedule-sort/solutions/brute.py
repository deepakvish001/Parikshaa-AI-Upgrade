import sys

# Plainly correct: pick the event that should be listed first among those left, again and again
# (selection sort). "Goes first" is written out level by level. O(n^2): small tests only.
data = sys.stdin.read().split()
n = int(data[0])
events = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), data[3 + 3 * i]) for i in range(n)]


def goes_first(a, b):
    if a[0] != b[0]:
        return a[0] < b[0]
    if a[1] - a[0] != b[1] - b[0]:
        return a[1] - a[0] < b[1] - b[0]
    return a[2] < b[2]


left = events[:]
lines = []
while left:
    best = 0
    for i in range(1, len(left)):
        if goes_first(left[i], left[best]):
            best = i
    lines.append(left.pop(best)[2])
print("\n".join(lines))
