import sys

# Plainly correct: pick the smallest remaining route again and again (selection sort).
# "Smaller" is written out field by field. O(m^2), so it is only held to the small tests.
data = sys.stdin.read().split()
m = int(data[0])
routes = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])) for i in range(m)]


def comes_before(a, b):
    if a[2] != b[2]:
        return a[2] < b[2]
    if a[0] != b[0]:
        return a[0] < b[0]
    return a[1] < b[1]


lines = []
left = routes[:]
while left:
    best = 0
    for i in range(1, len(left)):
        if comes_before(left[i], left[best]):
            best = i
    u, v, w = left.pop(best)
    lines.append(f"{u} {v} {w}")
print("\n".join(lines))
