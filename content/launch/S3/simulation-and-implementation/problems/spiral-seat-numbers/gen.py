# Args: seed n m q mode. Prints one test: "n m q", then q questions
# "P r c" (the number of seat (r, c)) or "S k" (where seat k is).
# Modes:
#   mixed  - random seats and random numbers, half and half
#   centre - seats and numbers on the innermost rings (the largest ring index)
#   rings  - numbers right at the start and end of rings, and the seats there
#   edges  - seats on the outer ring and in the 4 corners
# If n or m is 0, it is chosen at random from 1..12 (small halls for the brute).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "mixed"
rng = random.Random(seed)
if n == 0:
    n = rng.randint(1, 12)
if m == 0:
    m = rng.randint(1, 12)
total = n * m
rings = (min(n, m) + 1) // 2


def before(d):
    return n * m - (n - 2 * d) * (m - 2 * d)


def seat_on_ring(d):
    top, left, bottom, right = d + 1, d + 1, n - d, m - d
    side = rng.randint(0, 3)
    if side == 0:
        return top, rng.randint(left, right)
    if side == 1:
        return rng.randint(top, bottom), right
    if side == 2:
        return bottom, rng.randint(left, right)
    return rng.randint(top, bottom), left


lines = []
for _ in range(q):
    ask_seat = rng.random() < 0.5
    if mode == "centre":
        d = rings - 1 - rng.randint(0, min(2, rings - 1))
    elif mode == "edges":
        d = 0
    elif mode == "rings":
        d = rng.randint(0, rings - 1)
    else:
        d = None
    if ask_seat:
        if d is None:
            r, c = rng.randint(1, n), rng.randint(1, m)
        elif mode == "edges" and rng.random() < 0.5:
            r, c = rng.choice([(1, 1), (1, m), (n, m), (n, 1)])
        else:
            r, c = seat_on_ring(d)
        lines.append(f"P {r} {c}")
    else:
        if d is None:
            k = rng.randint(1, total)
        elif mode == "rings":
            k = rng.choice([before(d) + 1, min(total, before(d + 1)), before(d) + 2, max(1, before(d + 1) - 1)])
            k = max(1, min(total, k))
        else:
            k = rng.randint(before(d) + 1, min(total, before(d + 1)))
        lines.append(f"S {k}")
print(n, m, q)
print("\n".join(lines))
