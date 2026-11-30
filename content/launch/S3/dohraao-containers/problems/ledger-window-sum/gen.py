# Args: seed q k mode. Prints one test: q and k, then q lines "pay x" (1 <= x <= 10^9),
# "undo" or "total". The last line is always a total.
# Modes:
#   small  - amounts 1 .. 9, a mix of all 3 commands (the brute checks these)
#   random - amounts anywhere in 1 .. 10^9
#   big    - amounts within 1000 of 10^9, so the sum passes 2^31 after 3 entries
#   undo   - many undos, also on an empty screen and right after the oldest entry was dropped
#   fill   - k pays of 1 digit, then only totals (k should be about q / 2): adding up the
#            screen again for every total costs k steps each time
import random
import sys

args = sys.stdin.readline().split()
seed, q, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def amount():
    if mode in ("small", "fill"):
        return rng.randint(1, 9)
    if mode == "big":
        return 10**9 - rng.randint(0, 1000)
    return rng.randint(1, 10**9)


lines = []
if mode == "fill":
    for _ in range(min(k, q - 1)):
        lines.append(f"pay {amount()}")
    while len(lines) < q:
        lines.append("total")
else:
    w = {"small": (5, 2, 3), "random": (6, 1, 3), "big": (6, 1, 3), "undo": (4, 4, 3)}[mode]
    for _ in range(q - 1):
        kind = rng.choices(["pay", "undo", "total"], w)[0]
        lines.append(f"pay {amount()}" if kind == "pay" else kind)
    lines.append("total")
print(q, k)
print("\n".join(lines))
