# Args: seed n c mode D share. Prints one test: "n c", then the type of each of the n batches.
# Size note: the stated limits are n <= 2 * 10^5 and type numbers up to 10^9, but 2 * 10^5 ten-digit type
# numbers would be about 2.2 MB, far over the 900 KB input cap. A type number is only a label, so the tests
# with n near 2 * 10^5 use type numbers of at most 3 digits, and the tests with type numbers near 10^9 stop
# at about 7 * 10^4 batches.
# mode (D is the number of different types, share a percentage):
#   rand  - every batch gets 1 of D random type numbers (small numbers when D <= 999, else up to 10^9)
#   skew  - 1 type gets share% of the batches, the rest are spread over D - 1 other types
#   ties  - D types share the top count exactly, plus some batches of other types with smaller counts
#   near  - 1 type has the top count and D - 1 types have 1 batch less (they do not tie)
#   one   - every batch has the same type
#   spread - D types with counts as equal as possible (n / D each): the total n often wins
#   bigids - like rand, but the type numbers are random up to 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n, c = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
D = int(args[4]) if len(args) > 4 else 3
share = int(args[5]) if len(args) > 5 else 50
rng = random.Random(seed)


def labels(d, big):
    if big or d > 999:
        return rng.sample(range(1, 10**9 + 1), d)
    return rng.sample(range(1, 1000), d)


if mode in ("rand", "bigids"):
    ids = labels(D, mode == "bigids")
    types = [rng.choice(ids) for _ in range(n)]
elif mode == "skew":
    ids = labels(D, False)
    types = [ids[0] if rng.randint(1, 100) <= share else rng.choice(ids[1:] or ids) for _ in range(n)]
elif mode == "ties":
    top = max(1, (n * share // 100) // D)
    D = max(1, min(D, n // top))
    others = n - D * top
    per = max(1, top - 1)   # every other type gets fewer than top batches (when top > 1)
    need = D + (others + per - 1) // per
    ids = rng.sample(range(1, 1000 if need <= 999 else 100000), need)
    types = []
    for t in ids[:D]:
        types += [t] * top
    k = D
    while len(types) < n:
        take = min(per, n - len(types))
        types += [ids[k]] * take
        k += 1
    rng.shuffle(types)
elif mode == "near":
    D = max(1, min(D, n))
    top = max(1, n // D)
    per = max(1, top - 1)
    left = n - top - (D - 1) * (top - 1)
    need = D + (left + per - 1) // per
    ids = rng.sample(range(1, 1000 if need <= 999 else 100000), need)
    types = [ids[0]] * top
    for t in ids[1:D]:
        types += [t] * (top - 1)
    k = D
    while len(types) < n:
        types += [ids[k]] * min(per, n - len(types))
        k += 1
    rng.shuffle(types)
elif mode == "one":
    t = rng.randint(1, 999)
    types = [t] * n
elif mode == "spread":
    ids = labels(D, False)
    types = [ids[i % D] for i in range(n)]
    rng.shuffle(types)
else:
    raise SystemExit("unknown mode " + mode)

assert len(types) == n
sys.stdout.write(f"{n} {c}\n" + " ".join(map(str, types)) + "\n")
