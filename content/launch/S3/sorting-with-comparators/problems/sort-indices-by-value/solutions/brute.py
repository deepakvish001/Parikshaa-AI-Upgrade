import sys

# Plainly correct: again and again, pick the account that should come next among those left
# (selection sort). The rule is written out: lower balance first, then the smaller number. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
bal = [int(x) for x in data[1:1 + n]]


def comes_first(i, j):
    if bal[i] != bal[j]:
        return bal[i] < bal[j]
    return i < j


left = list(range(n))
picked = []
while left:
    best = 0
    for t in range(1, len(left)):
        if comes_first(left[t], left[best]):
            best = t
    picked.append(left.pop(best) + 1)
print(" ".join(map(str, picked)))
