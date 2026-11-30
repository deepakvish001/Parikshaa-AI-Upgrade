# Args: seed n q mode. Prints one test: n and q, the n starting badges, then q operations.
# The roster never holds more than 1000 badges, and the last operation is always F.
# Modes:
#   small  - badges 1..50, rotations k in 0..30 with a few huge ones (the brute checks these)
#   random - every kind of operation, k anywhere in 0..10^18
#   heavy  - mostly R with k = size / 2 (the most moves a correct program makes), a few huge k
#   empty  - many D, so the roster is often empty when an R or an F comes
#   bigk   - every k is above 2^31, so a 32-bit k is cut to the wrong value
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
CAP = 1000
BIG = 10**18
top = 50 if mode == "small" else 10**9


def badge():
    return rng.randint(1, top)


def pick_k(size):
    if mode == "small":
        return rng.randint(0, 30) if rng.random() < 0.85 else rng.randint(0, BIG)
    if mode == "heavy":
        if rng.random() < 0.9:
            return size // 2
        return rng.randint(0, BIG)
    if mode == "bigk":
        return rng.randint(2**31, BIG)
    if mode == "empty":
        return rng.choice([rng.randint(0, 10), rng.randint(0, BIG)])
    return rng.choice([rng.randint(0, 2000), rng.randint(0, 2**32), rng.randint(0, BIG)])


roster = [badge() for _ in range(n)]
size = n
ops = []
if mode == "heavy":
    weights = {"R": 0.94, "F": 0.03, "D": 0.015, "A": 0.015}
elif mode == "empty":
    weights = {"R": 0.3, "F": 0.15, "D": 0.35, "A": 0.2}
else:
    weights = {"R": 0.4, "F": 0.2, "D": 0.2, "A": 0.2}
kinds = list(weights)
for t in range(q):
    op = "F" if t == q - 1 else rng.choices(kinds, [weights[x] for x in kinds])[0]
    if op == "A" and size >= CAP:
        op = "R"
    if op == "R":
        ops.append(f"R {pick_k(size)}")
    elif op == "A":
        ops.append(f"A {badge()}")
        size += 1
    elif op == "D":
        ops.append("D")
        size = max(0, size - 1)
    else:
        ops.append("F")
print(n, q)
print(" ".join(map(str, roster)))
print("\n".join(ops))
