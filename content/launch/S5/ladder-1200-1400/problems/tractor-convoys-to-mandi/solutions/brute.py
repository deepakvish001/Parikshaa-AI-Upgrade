import sys
from fractions import Fraction

# Brute force: sort from the front of the road. A tractor's real arrival time is the largest
# arrival time (alone) of any tractor at or ahead of it, because it can never pass them.
# Tractors with the same real arrival time arrive together: one convoy. O(n^2) with exact fractions.
data = sys.stdin.read().split()
n, D = int(data[0]), int(data[1])
tr = sorted(((int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)), reverse=True)
alone = [Fraction(D - p, v) for p, v in tr]
real = [max(alone[: i + 1]) for i in range(n)]
sizes = []
for i in range(n):
    if i > 0 and real[i] == real[i - 1]:
        sizes[-1] += 1
    else:
        sizes.append(1)
print(len(sizes))
print(" ".join(map(str, sizes)))
