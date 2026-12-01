# Args: seed n mode pct. Prints one test: n, then a string of n characters 0/1 (0 = loaded, 1 = empty).
# Modes: random (each wagon is 1 with probability pct %), desc (the first pct % of wagons are 1, the rest 0:
# every 1 must pass every 0, the largest answers; 50 % gives 10^10 at n = 2 * 10^5), asc (0s first, then pct % 1s:
# answer 0), alt (1 0 1 0 ...), blocks (runs of equal wagons, each 1 to pct long).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
pct = int(args[3]) if len(args) > 3 else 50
rng = random.Random(seed)

if mode == "desc":
    k = n * pct // 100
    s = "1" * k + "0" * (n - k)
elif mode == "asc":
    k = n * pct // 100
    s = "0" * (n - k) + "1" * k
elif mode == "alt":
    s = ("10" * n)[:n]
elif mode == "blocks":
    parts, c, total = [], rng.choice("01"), 0
    while total < n:
        L = min(n - total, rng.randint(1, max(1, pct)))
        parts.append(c * L)
        total += L
        c = "1" if c == "0" else "0"
    s = "".join(parts)
else:
    s = "".join("1" if rng.randrange(100) < pct else "0" for _ in range(n))
print(n)
print(s)
