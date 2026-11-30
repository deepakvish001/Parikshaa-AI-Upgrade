# Args: seed n q mode. Prints one test: n desks, the morning sheet (n characters, "." free and
# "#" taken), and q lines "take d", "free d" or "near x" with 1 <= d, x <= n. The last line is a near.
# Modes:
#   random - about half the desks free; takes, frees and nears anywhere
#   small  - same, meant for small n, so ties and NONE happen often (the brute checks these)
#   ties   - only multiples of 4 are free; most nears land halfway between 2 free desks
#   side   - a block at the left or right end is taken; nears land inside it, so the nearest
#            free desk is on 1 side only (floor or ceiling is null)
#   full   - every desk is taken; frees, takes and nears follow, NONE answers are common
#   sparse - only a few free desks, spread out; nears anywhere
#   wall   - only desk 1 is free and nears ask near desk n (a linear scan walks the whole row)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode in ("random", "small"):
    sheet = ["." if rng.random() < 0.5 else "#" for _ in range(n)]
elif mode == "ties":
    sheet = ["." if d % 4 == 0 else "#" for d in range(1, n + 1)]
elif mode == "side":
    m = max(1, int(n * rng.uniform(0.3, 0.8)))
    left = rng.random() < 0.5
    sheet = ["#" if (d <= m if left else d > n - m) else "." for d in range(1, n + 1)]
elif mode == "sparse":
    sheet = ["#"] * n
    for _ in range(max(1, n // 5000)):
        sheet[rng.randint(0, n - 1)] = "."
elif mode == "wall":
    sheet = ["#"] * n
    sheet[0] = "."
else:
    sheet = ["#"] * n
lines = []
for k in range(q):
    r = rng.random()
    if mode == "ties" and r < 0.8:
        lines.append(f"near {min(n, 4 * rng.randint(0, n // 4) + 2)}")
    elif mode == "side" and r < 0.8:
        taken = [d for d in (rng.randint(1, n) for _ in range(4)) if sheet[d - 1] == "#"]
        lines.append(f"near {taken[0] if taken else rng.randint(1, n)}")
    elif mode == "wall":
        lines.append(f"near {n - rng.randint(0, min(20, n - 1))}")
    elif mode in ("sparse",) and r < 0.9:
        lines.append(f"near {rng.randint(1, n)}")
    else:
        kind = rng.choices(["take", "free", "near"], (4, 2, 4) if mode != "full" else (3, 2, 5))[0]
        lines.append(f"{kind} {rng.randint(1, n)}")
if not lines[-1].startswith("near"):
    lines[-1] = f"near {rng.randint(1, n)}"
print(n, q)
print("".join(sheet))
print("\n".join(lines))
