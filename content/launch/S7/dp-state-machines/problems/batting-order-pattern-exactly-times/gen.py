# Args: seed n k m equal | seed mode. Modes: chain (pattern whose fallback takes two
# steps), border (periodic pattern, many overlaps), none (zero appearances wanted), one (exactly one, not at least).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    if A[1] == "chain":
        n, k, p = 1000, rng.randint(3, 8), rng.choice(["LLRLLL", "RRLRRR"])
    elif A[1] == "border":
        p = rng.choice(["LRLRL", "RLLRLLRL"])
        n, k = 200, 12
    elif A[1] == "none":
        n, k, p = 1000, 0, rng.choice(["LLR", "LRL", "RR"])
    else:
        n, k, p = 1000, 1, "".join(rng.choice("LR") for _ in range(8))
    print(n, k)
    print(p)
    sys.exit()

n, k, m = A[1], A[2], A[3]
print(n, k)
if A[4] == 1:
    print("L" * m)
else:
    print("".join(rng.choice("LR") for _ in range(m)))
