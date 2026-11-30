import sys

# Plainly correct: pick the window that must come first among those left, again and again
# (selection sort), with "comes first" written out rule by rule. O(n^2): small tests only.
data = sys.stdin.read().split()
n = int(data[0])
wins = [(int(data[1 + 2 * i]), int(data[2 + 2 * i]), i + 1) for i in range(n)]


def comes_first(a, b):
    if a[1] != b[1]:
        return a[1] < b[1]
    if a[0] != b[0]:
        return a[0] > b[0]
    return a[2] < b[2]


left = wins[:]
picked = []
while left:
    best = 0
    for i in range(1, len(left)):
        if comes_first(left[i], left[best]):
            best = i
    picked.append(left.pop(best)[2])
print(" ".join(map(str, picked)))
