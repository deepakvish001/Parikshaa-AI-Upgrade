# Args: seed tlo thi nlo nhi vlo vhi. Prints T (tlo..thi), then for each case a line with n
# (nlo..nhi, cut down so that the sum of n stays at most 200000) and a line with n numbers in vlo..vhi.
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi, nlo, nhi, vlo, vhi = (int(x) for x in args[:7])
rng = random.Random(seed)
t = rng.randint(tlo, thi)
budget = 200000
lines = [str(t)]
for i in range(t):
    left_after = t - i - 1
    n = min(rng.randint(nlo, nhi), budget - left_after)
    budget -= n
    lines.append(str(n))
    lines.append(" ".join(str(rng.randint(vlo, vhi)) for _ in range(n)))
print("\n".join(lines))
