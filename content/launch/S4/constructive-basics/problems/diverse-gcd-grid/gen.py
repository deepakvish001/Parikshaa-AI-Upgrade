# Args: seed t rlo rhi clo chi. Prints one test: t, then t lines "r c" with r random in rlo..rhi
# and c random in clo..chi. Cases stop early if the next board would push the total of r * c past
# 10^5 (the stated limit), so the first line holds the real count.
import random
import sys

args = sys.stdin.readline().split()
seed, t, rlo, rhi, clo, chi = (int(x) for x in args[:6])
rng = random.Random(seed)
LIMIT = 10**5
cases = []
total = 0
for _ in range(t):
    r, c = rng.randint(rlo, rhi), rng.randint(clo, chi)
    if total + r * c > LIMIT:
        break
    total += r * c
    cases.append((r, c))
sys.stdout.write("\n".join([str(len(cases))] + [f"{r} {c}" for r, c in cases]) + "\n")
