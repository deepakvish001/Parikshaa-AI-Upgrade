# Args: seed n mode. Prints one test: "n C L0", then n lines "t IN v" or "t OUT v".
# Modes:
#   small   - C up to 20, amounts up to 15, times 0..8 (many ties; the brute checks these)
#   random  - C and amounts anywhere up to 2*10^9, times up to 10^9
#   big     - C = 2*10^9, almost only big inflows: level + v passes 2^31 and the
#             spill total passes 10^13
#   drain   - mostly big outflows from a small tank: the level hits 0 again and again
#   ties    - every event at the same few times, so the log order decides
#   reverse - the log is written newest first (times go down)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = 2 * 10**9
T = 10**9
if mode == "small":
    cap = rng.randint(1, 20)
    ev = [(rng.randint(0, 8), rng.choice(["IN", "OUT"]), rng.randint(1, 15)) for _ in range(n)]
elif mode == "big":
    cap = V
    ev = [(rng.randint(0, T), "IN" if rng.random() < 0.9 else "OUT", rng.randint(V - 10**6, V)) for _ in range(n)]
elif mode == "drain":
    cap = rng.randint(1000, 10**6)
    ev = [(rng.randint(0, T), "OUT" if rng.random() < 0.6 else "IN", rng.randint(1, cap)) for _ in range(n)]
elif mode == "ties":
    cap = rng.randint(1, V)
    times = [rng.randint(0, T) for _ in range(3)]
    ev = [(rng.choice(times), rng.choice(["IN", "OUT"]), rng.randint(1, cap)) for _ in range(n)]
elif mode == "reverse":
    cap = rng.randint(1, V)
    ts = sorted((rng.randint(0, T) for _ in range(n)), reverse=True)
    ev = [(t, rng.choice(["IN", "OUT"]), rng.randint(1, V)) for t in ts]
else:
    cap = rng.randint(1, V)
    ev = [(rng.randint(0, T), rng.choice(["IN", "OUT"]), rng.randint(1, V)) for _ in range(n)]
level = rng.randint(0, cap)
lines = [f"{n} {cap} {level}"] + [f"{t} {k} {v}" for t, k, v in ev]
print("\n".join(lines))
