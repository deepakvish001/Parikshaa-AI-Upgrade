# Args: seed nlo nhi vlo vhi. Prints n trips (n in nlo..nhi), one per line, each in vlo..vhi,
# then the sentinel 1000001. The last trip is nudged by 1 when the average would be an exact rounding
# tie at 2 decimals, or would print as -0.00, so that every language prints the same text.
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, vlo, vhi = (int(x) for x in args[:5])
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
trips = [rng.randint(vlo, vhi) for _ in range(n)]


def bad(s, c):
    a = abs(s)
    tie = (a * 1000) % c == 0 and (a * 1000 // c) % 10 == 5
    minus_zero = s < 0 and a * 200 < c
    return tie or minus_zero


s = sum(trips)
step = 1 if trips[-1] < vhi else -1
while bad(s, n):
    trips[-1] += step
    s += step
print("\n".join(str(v) for v in trips))
print(1000001)
