import sys

# Plainly correct: pick the team that should rank highest among those left, again and again
# (selection sort). "Ranks higher" is written out key by key. O(n^2): small tests only.
data = sys.stdin.read().split()
n = int(data[0])
teams = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), data[3 + 3 * i]) for i in range(n)]


def ranks_higher(a, b):
    if a[0] != b[0]:
        return a[0] > b[0]
    if a[1] != b[1]:
        return a[1] < b[1]
    return a[2] < b[2]


left = teams[:]
lines = []
while left:
    best = 0
    for i in range(1, len(left)):
        if ranks_higher(left[i], left[best]):
            best = i
    lines.append(left.pop(best)[2])
print("\n".join(lines))
