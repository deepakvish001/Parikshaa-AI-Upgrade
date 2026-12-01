# Args: seed n [mode] [weights]. Prints one test: n flags from R, W, B.
# Modes: random (default; optional weights like 1:1:1 for R:W:B), only-R, only-W, only-B,
#        sorted (R...W...B already), reversed (B...W...R), wbr (the block "WBR" repeated:
#        a B swap brings an R into mid, the trap of moving mid after a blue swap),
#        rb (only R and B, mixed), alternating (RBRB... then W at the end).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "random":
    w = [int(x) for x in args[3].split(":")] if len(args) > 3 else [1, 1, 1]
    s = "".join(rng.choices("RWB", weights=w, k=n))
elif mode.startswith("only-"):
    s = mode[-1] * n
elif mode in ("sorted", "reversed"):
    c = sorted(rng.choices("RWB", k=n), key="RWB".index)
    s = "".join(c if mode == "sorted" else c[::-1])
elif mode == "wbr":
    s = ("WBR" * (n // 3 + 1))[:n]
elif mode == "rb":
    s = "".join(rng.choice("RB") for _ in range(n))
elif mode == "alternating":
    s = ("RB" * n)[: n - 1] + "W"
print(n)
print(s)
