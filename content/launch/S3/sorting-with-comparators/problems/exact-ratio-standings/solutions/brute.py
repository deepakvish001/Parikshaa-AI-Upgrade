import sys
from fractions import Fraction

# Plainly correct: exact fractions and selection. Pick the team that ranks highest among those
# left, again and again. O(n^2): small tests only.
data = sys.stdin.read().split()
n = int(data[0])
teams = [(data[1 + 3 * i], Fraction(int(data[2 + 3 * i]), int(data[3 + 3 * i])), int(data[3 + 3 * i])) for i in range(n)]


def ranks_higher(a, b):
    if a[1] != b[1]:
        return a[1] > b[1]
    if a[2] != b[2]:
        return a[2] > b[2]
    return a[0] < b[0]


left = teams[:]
lines = []
while left:
    best = 0
    for i in range(1, len(left)):
        if ranks_higher(left[i], left[best]):
            best = i
    lines.append(left.pop(best)[0])
print("\n".join(lines))
