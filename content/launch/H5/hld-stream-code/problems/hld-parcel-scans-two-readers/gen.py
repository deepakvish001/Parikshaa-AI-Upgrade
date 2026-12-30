import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, parts, groups, kind = A[0], A[1], A[2], A[3], A[4]
out, names, k = [], [], 0
keys = ["".join(rng.choice("abcdefgh123") for _ in range(rng.randint(1, 4))) for _ in range(max(2, parts * 2))]
while len(out) < n:
    r = rng.random()
    if len(names) < groups and (not names or r < 0.08):
        names.append(f"g{len(names) + 1}")
        out.append(f"join {names[-1]} {rng.choice(['old', 'new', 'new'])}")
        continue
    g = rng.choice(names)
    if r < (0.7 if kind == "busy" else 0.4):
        k += 1
        out.append(f"add {rng.choice(keys)} s{k}")
    elif r < 0.78:
        out.append(f"read {g} {rng.randrange(parts)} {rng.choice([1, 1, 2, 3, 1000])}")
    elif r < 0.84:
        out.append(f"commit {g}")
    elif r < (0.95 if kind == "crash" else 0.9):
        out.append(f"restart {g}")
    else:
        out.append(f"lag {g}")
print(len(out) + 1)
print(parts)
print("\n".join(out))
