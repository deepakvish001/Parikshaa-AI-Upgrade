# Args: seed tlo thi llo lhi alo ahi. Prints T (tlo..thi), then T lines "a b".
# Each range has a length L in llo..hi (cut down so that the sum of all lengths stays at most 100000)
# and starts at a random a in alo..ahi (moved down if needed so that b = a + L - 1 stays at most 10^6).
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi, llo, lhi, alo, ahi = (int(x) for x in args[:7])
rng = random.Random(seed)
t = rng.randint(tlo, thi)
budget = 100000
lines = [str(t)]
for i in range(t):
    left_after = t - i - 1
    length = max(1, min(rng.randint(llo, lhi), budget - left_after))
    budget -= length
    a = rng.randint(alo, ahi)
    a = max(1, min(a, 1000000 - length + 1))
    lines.append(f"{a} {a + length - 1}")
print("\n".join(lines))
