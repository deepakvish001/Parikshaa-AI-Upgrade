# Args: seed n q mode. Prints one test: n values (0 .. 10^6) and q commands "drop-at i"
# (1 <= i <= current length) or "drop-value v". drop-at only appears while the list is not empty.
# Modes:
#   small  - values 0 .. 6, so values look like positions and repeat a lot (the brute checks these)
#   random - values 0 .. 10^6, drop-value names a value on the list most of the time
#   mixed  - values 0 .. 30, about half drop-at and half drop-value
#   drain  - q is about n and almost every command hits, so the list ends small or empty
#   far    - small values on a long list; drop-value of values far bigger than the length
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
top = {"small": 6, "random": 10**6, "mixed": 30, "drain": 12, "far": 20}[mode]
a = [rng.randint(0, top) for _ in range(n)]
cur = list(a)
cmds = []
for _ in range(q):
    p_at = {"small": 0.4, "random": 0.4, "mixed": 0.5, "drain": 0.5, "far": 0.3}[mode]
    if cur and rng.random() < p_at:
        i = rng.randint(1, len(cur))
        cur.pop(i - 1)
        cmds.append(f"drop-at {i}")
    else:
        if mode == "far" and rng.random() < 0.5:
            v = rng.randint(10**5, 10**6)
        elif cur and rng.random() < (0.95 if mode == "drain" else 0.75):
            v = rng.choice(cur)
        else:
            v = rng.randint(0, top)
        if v in cur:
            cur.remove(v)
        cmds.append(f"drop-value {v}")
print(n, q)
print(" ".join(map(str, a)))
print("\n".join(cmds))
