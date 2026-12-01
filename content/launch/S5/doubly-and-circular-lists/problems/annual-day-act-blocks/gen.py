# Args: seed n m mode [maxlen]. Prints one test: n acts and m block moves "a b c".
# The generator keeps the running order in a doubly linked list, so every move is valid:
# a comes before b (or a = b), the block a..b is contiguous, and c is 0 or an act outside it.
# The sum of all block lengths stays at most 2 * 10^6.
# Modes:
#   random - block lengths 1..maxlen (default 20), c random (sometimes 0)
#   front  - c is 0 (move to the front) half of the time
#   end    - c is the last act half of the time
#   noop   - c is often the act right before a (the move changes nothing)
#   chain  - the next block often starts at the act that ended up right after the last block
#   big    - some blocks are very long (up to n / 2) within the length budget
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
maxlen = int(args[4]) if len(args) > 4 else 20
rng = random.Random(seed)
BUDGET = 2 * 10**6
TAIL = n + 1
prv = list(range(-1, n + 1))
nxt = list(range(1, n + 3))
nxt[TAIL] = -1
used = 0
ops = []
last_rest = 0
for i in range(m):
    left = m - i
    room = max(1, (BUDGET - used) // left)
    if mode == "big" and rng.random() < 0.05:
        want = rng.randint(1, max(1, min(n // 2, BUDGET - used - left)))
    else:
        want = rng.randint(1, max(1, min(maxlen, room)))
    if mode == "chain" and last_rest not in (0, TAIL) and rng.random() < 0.7:
        a = last_rest
    else:
        a = rng.randint(1, n)
    block = [a]
    b = a
    while len(block) < want and nxt[b] != TAIL:
        b = nxt[b]
        block.append(b)
    inside = set(block)
    used += len(block)
    r = rng.random()
    if len(inside) == n:
        c = 0
    elif mode == "front" and r < 0.5:
        c = 0
    elif mode == "end" and r < 0.5 and prv[TAIL] not in inside:
        c = prv[TAIL]
    elif mode == "noop" and r < 0.5:
        c = prv[a]
    elif r < 0.05:
        c = 0
    else:
        c = rng.randint(1, n)
        while c in inside:
            c = rng.randint(1, n)
    ops.append(f"{a} {b} {c}")
    before, after = prv[a], nxt[b]
    nxt[before] = after
    prv[after] = before
    rest = nxt[c]
    nxt[c] = a
    prv[a] = c
    nxt[b] = rest
    prv[rest] = b
    last_rest = rest
assert used <= BUDGET
print(n, m)
print("\n".join(ops))
