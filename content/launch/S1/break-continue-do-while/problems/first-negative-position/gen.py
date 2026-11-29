# Args: seed nlo nhi vlo vhi first.
# Prints n (nlo <= n <= nhi) on line 1 and n whole numbers on line 2.
# first = -1: no negative value (values from max(vlo, 0) to vhi).
# first = 0: every value random in vlo..vhi.
# first = k > 0: days before k are 0 or more, day k is negative, later days random (k is cut to n).
# first = -2: the only negative value is on the last day.
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, vlo, vhi, first = (int(x) for x in args[:6])
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
if first == -2:
    first = n
if first > n:
    first = n
vals = []
for day in range(1, n + 1):
    if first == 0:
        vals.append(rng.randint(vlo, vhi))
    elif first == -1 or day < first:
        vals.append(rng.randint(max(vlo, 0), max(vhi, 0)))
    elif day == first:
        vals.append(rng.randint(vlo, -1) if vlo < 0 else -1)
    else:
        vals.append(rng.randint(vlo, vhi))
print(n)
print(*vals)
