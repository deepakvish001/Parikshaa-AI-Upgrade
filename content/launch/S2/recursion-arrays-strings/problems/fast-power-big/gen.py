# Args: seed t blo bhi elo ehi spread. Prints one test: t, then t lines "b e".
# b is uniform in blo..bhi. spread 0: e uniform in elo..ehi. spread 1: first a random bit length,
# so small and huge exponents both appear (e is still kept inside elo..ehi).
import random
import sys

args = sys.stdin.readline().split()
seed, t, blo, bhi, elo, ehi, spread = map(int, args[:7])
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    b = rng.randint(blo, bhi)
    if spread:
        bits = rng.randint(0, ehi.bit_length())
        e = rng.randint(0, (1 << bits) - 1) if bits > 0 else 0
        e = min(max(e, elo), ehi)
    else:
        e = rng.randint(elo, ehi)
    lines.append(f"{b} {e}")
print("\n".join(lines))
