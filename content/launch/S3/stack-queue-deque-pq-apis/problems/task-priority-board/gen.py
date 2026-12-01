# Args: seed q mode. Prints one test: q lines "add name p time" or "next", at least 1 next.
# name: 1..8 lowercase letters, p in -2*10^9..2*10^9, time in 1..10^9 (not in input order).
# Modes:
#   random  - priorities and times anywhere
#   ties    - only 3 priorities and 4 times, short names: the tie rules decide often
#   extreme - priorities at or near +-2*10^9, so a difference of 2 passes 2^31 - 1
#   names   - 1 priority and 1 time: only the names decide (prefixes like "ab" and "abc")
#   idle    - many nexts, so the board is often empty
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 2 * 10**9
letters = "abcdefghijklmnopqrstuvwxyz"


def name():
    if mode in ("ties", "names"):
        return "".join(rng.choice("abc") for _ in range(rng.randint(1, 4)))
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, 8)))


def prio():
    if mode == "ties":
        return rng.choice([-5, 0, 7])
    if mode == "names":
        return 42
    if mode == "extreme":
        return rng.choice([B, -B, B - 1, -B + 1, B - rng.randint(0, 1000), -B + rng.randint(0, 1000), 0])
    return rng.randint(-B, B)


def tm():
    if mode == "ties":
        return rng.choice([5, 9, 12, 30])
    if mode == "names":
        return 100
    return rng.randint(1, 10**9)


p_next = {"idle": 0.6, "extreme": 0.35}.get(mode, 0.4)
lines = []
nexts = 0
for k in range(q):
    if rng.random() < p_next or (k == q - 1 and nexts == 0):
        lines.append("next")
        nexts += 1
    else:
        lines.append(f"add {name()} {prio()} {tm()}")
print(q)
print("\n".join(lines))
