# Args: seed tlo thi vlo vhi. Prints T (tlo..thi) on line 1, then T lines "l w" with l, w in vlo..vhi.
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi, vlo, vhi = (int(x) for x in args[:5])
rng = random.Random(seed)
t = rng.randint(tlo, thi)
lines = [str(t)]
for _ in range(t):
    lines.append(f"{rng.randint(vlo, vhi)} {rng.randint(vlo, vhi)}")
print("\n".join(lines))
