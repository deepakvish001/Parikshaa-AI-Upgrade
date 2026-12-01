import sys

# Plainly correct: try every house position as the meeting point and add up all the walks.
# Enough candidates: the total walk changes by a straight line between 2 neighbouring
# houses (and grows outside them), so its smallest value, and the smallest point that
# reaches it, is always at a house. Keep the smallest total, and on a tie the smaller point.
# O(n^2), fine for small tests.
data = sys.stdin.read().split()
n = int(data[0])
x = [int(t) for t in data[1:1 + n]]
best = None
for p in sorted(set(x)):
    total = sum(abs(v - p) for v in x)
    if best is None or total < best[0]:
        best = (total, p)
print(best[0], best[1])
