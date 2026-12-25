# Args: seed q maxn mode. Prints one test: "q", then q lines "n r" with 0 <= r <= n <= maxn.
# Size note: q <= 5 * 10^4 lines of at most 15 bytes is about 750 KB, so the largest tests reach every
# stated limit at once.
# mode (how n and r are drawn):
#   rand  - n in 0..maxn, r in 0..n
#   half  - n in maxn - 1000..maxn, r within 100 of n / 2 (the most work for a per-query product)
#   ends  - r in {0, 1, n - 1, n} (answers 1 and n)
#   tiny  - n in 0..20
#   spike - every n is at most 1000 except the last query, at maxn (catches a table sized by the first query)
#   grow  - n rises query by query up to maxn (catches a table grown lazily and left half filled)
#   mixed - each query picks one of rand, half, ends
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)


def one(m):
    if m == "rand":
        n = rng.randint(0, maxn)
        return n, rng.randint(0, n)
    if m == "half":
        n = rng.randint(max(0, maxn - 1000), maxn)
        r = min(n, max(0, n // 2 + rng.randint(-100, 100)))
        return n, r
    if m == "ends":
        n = rng.randint(1, maxn)
        return n, rng.choice([0, 1, n - 1, n])
    if m == "tiny":
        n = rng.randint(0, min(20, maxn))
        return n, rng.randint(0, n)
    if m == "mixed":
        return one(rng.choice(["rand", "half", "ends"]))
    raise SystemExit("unknown mode " + m)


lines = [str(q)]
for i in range(q):
    if mode == "spike":
        n = maxn if i == q - 1 else rng.randint(0, min(1000, maxn))
        r = n // 2 if i == q - 1 else rng.randint(0, n)
    elif mode == "grow":
        n = (i + 1) * maxn // q
        r = rng.randint(0, n)
    else:
        n, r = one(mode)
    lines.append(f"{n} {r}")
sys.stdout.write("\n".join(lines) + "\n")
