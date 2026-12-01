# Args: seed n q maxv [mode]. Prints one test.
# Modes: random (default), ends (every question is roll 1 or roll n),
#        last (every question is roll n), rising (mark of roll k is k % (maxv + 1), so a box mix-up shows).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "rising":
    marks = [k % (maxv + 1) for k in range(1, n + 1)]
else:
    marks = [rng.randint(0, maxv) for _ in range(n)]
if mode == "ends":
    rolls = [rng.choice((1, n)) for _ in range(q)]
elif mode == "last":
    rolls = [n] * q
else:
    rolls = [rng.randint(1, n) for _ in range(q)]
lines = [str(n), " ".join(map(str, marks)), str(q)]
lines.extend(map(str, rolls))
print("\n".join(lines))
