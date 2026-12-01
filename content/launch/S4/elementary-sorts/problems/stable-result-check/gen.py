# Args: seed n maxk mode. Prints one test. Keys are in 1..maxk (a small maxk gives many equal keys);
# names are random, 1 to 10 lowercase letters, so their alphabetical order has nothing to do with the input order.
# Modes (what the claimed order p is):
#   stable      the correct stable order                                   -> YES
#   unstable    the stable order, then 2 neighbours with equal keys swapped -> NO NOT_STABLE
#   revties     sorted by key, but every block of equal keys reversed       -> NO NOT_STABLE (YES if no tie)
#   lasttie     the stable order with only the last tie of the list swapped -> NO NOT_STABLE
#   unsorted    the stable order, then 2 neighbours with different keys swapped -> NO NOT_SORTED
#   both        a tie swapped near the front, a key drop near the end       -> NO NOT_SORTED
#   random      a random permutation                                        -> almost always NO NOT_SORTED
#   identity    p = 1 2 ... n, whatever the keys are
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n, maxk = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

key = [0] + [rng.randint(1, maxk) for _ in range(n)]
names = [""] + ["".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, 10))) for _ in range(n)]
p = sorted(range(1, n + 1), key=lambda r: key[r])  # Python's sort is stable: the correct order


def tie_places():
    return [x for x in range(n - 1) if key[p[x]] == key[p[x + 1]]]


def drop_places():
    return [x for x in range(n - 1) if key[p[x]] != key[p[x + 1]]]


if mode == "unstable":
    t = tie_places()
    if t:
        x = rng.choice(t)
        p[x], p[x + 1] = p[x + 1], p[x]
elif mode == "lasttie":
    t = tie_places()
    if t:
        x = t[-1]
        p[x], p[x + 1] = p[x + 1], p[x]
elif mode == "revties":
    p = sorted(range(1, n + 1), key=lambda r: (key[r], -r))
elif mode == "unsorted":
    d = drop_places()
    if d:
        x = rng.choice(d)
        p[x], p[x + 1] = p[x + 1], p[x]
elif mode == "both":
    t = [x for x in tie_places() if x < n // 3]
    d = [x for x in drop_places() if x > 2 * n // 3]
    if t:
        x = t[0]
        p[x], p[x + 1] = p[x + 1], p[x]
    if d:
        x = d[-1]
        p[x], p[x + 1] = p[x + 1], p[x]
elif mode == "random":
    rng.shuffle(p)
elif mode == "identity":
    p = list(range(1, n + 1))
lines = [str(n)] + [f"{key[i]} {names[i]}" for i in range(1, n + 1)] + [" ".join(map(str, p))]
print("\n".join(lines))
