# Args: seed n total [mode]. Prints one test: n kinds whose counts (each >= 1) add up to total.
# Modes: random (a random split), flat (counts as equal as possible), tight (one kind has exactly
#        (total + 1) // 2 plates: the most a good row allows), over (one kind has (total + 1) // 2 + 1:
#        no good row), lead (one kind has about a third of the plates, the rest random).
import random
import sys

args = sys.stdin.readline().split()
seed, n, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
assert total >= n


def split(count, parts):
    """count plates into parts kinds, each at least 1."""
    if parts == 0:
        return []
    cuts = sorted(rng.sample(range(1, count), parts - 1)) if parts > 1 else []
    edges = [0] + cuts + [count]
    return [edges[i + 1] - edges[i] for i in range(parts)]


if mode == "flat":
    c = [total // n + (1 if i < total % n else 0) for i in range(n)]
elif mode in ("tight", "over", "lead"):
    big = (total + 1) // 2 if mode == "tight" else (total + 1) // 2 + 1 if mode == "over" else max(1, total // 3)
    big = min(big, total - (n - 1))
    rest = split(total - big, n - 1)
    c = rest[:]
    c.insert(rng.randint(0, n - 1), big)
else:
    c = split(total, n)
print(n)
print(" ".join(map(str, c)))
