# Args: seed n m vhi [mode]. Prints one test: two increasing lists of roll numbers from 1..vhi.
# Modes: rand (default: two random lists), overlap (about half of the shorter list is also in the other),
#        same (b is a copy of a; m is ignored), subset (b is part of a), below (every b is smaller than every a),
#        above (every b is bigger than every a), interleave (a odd, b even), tail (a ends early, b runs on).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, vhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)


def pick(k, lo, hi):
    return sorted(rng.sample(range(lo, hi + 1), k))


if mode == "same":
    a = pick(n, 1, vhi)
    b = list(a)
elif mode == "subset":
    a = pick(n, 1, vhi)
    b = sorted(rng.sample(a, min(m, n)))
elif mode == "overlap":
    a = pick(n, 1, vhi)
    shared = rng.sample(a, min(n, m) // 2)
    in_a = set(a)
    rest = [x for x in rng.sample(range(1, vhi + 1), min(vhi, m * 3)) if x not in in_a]
    b = sorted(shared + rest[:m - len(shared)])
elif mode == "below":
    b = pick(m, 1, vhi // 2)
    a = pick(n, vhi // 2 + 1, vhi)
elif mode == "above":
    a = pick(n, 1, vhi // 2)
    b = pick(m, vhi // 2 + 1, vhi)
elif mode == "interleave":
    a = sorted(2 * x - 1 for x in rng.sample(range(1, vhi // 2 + 1), n))
    b = sorted(2 * x for x in rng.sample(range(1, vhi // 2 + 1), m))
elif mode == "tail":
    a = pick(n, 1, vhi // 3)
    b = pick(m, 1, vhi)
else:
    a = pick(n, 1, vhi)
    b = pick(m, 1, vhi)
print(len(a), len(b))
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
