# Args: seed q mode. Prints one test. Every pop finds a non-empty sequence, every get i has
# 1 <= i <= size, and the last 2 operations are "pb x" and a get, so there is always 1 get.
# Modes:
#   small  - values 1..50, a short sequence (the brute checks these)
#   tiny   - values 1..9, mixed operations (keep q <= 10^5 so the input stays under 1 MiB)
#   random - values anywhere in 1..10^9, mixed operations (keep q <= 50000)
#   ends   - every get asks for item 1 or the last item (breaks an off-by-one at the ends)
#   front  - q - 2 times "pf 5" (a vector that inserts at its front shifts everything each time)
#   middle - 2/3 of the operations are "pb 5", then gets near the middle (a linked list walks
#            half the list for each get)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
top = {"small": 50, "random": 10 ** 9}.get(mode, 9)

ops = []
size = 0
body = q - 2
if mode == "front":
    ops = ["pf 5"] * body
    size = body
elif mode == "middle":
    pushes = 2 * body // 3
    ops = ["pb 5"] * pushes
    size = pushes
    for _ in range(body - pushes):
        ops.append(f"get {size // 2 + rng.randint(-50, 50)}")
else:
    for _ in range(body):
        r = rng.random()
        if size == 0 or r < 0.25:
            ops.append(f"pf {rng.randint(1, top)}")
            size += 1
        elif r < 0.5:
            ops.append(f"pb {rng.randint(1, top)}")
            size += 1
        elif r < 0.75:
            if mode == "ends":
                ops.append(f"get {rng.choice([1, size])}")
            else:
                ops.append(f"get {rng.randint(1, size)}")
        elif r < 0.875:
            ops.append("of")
            size -= 1
        else:
            ops.append("ob")
            size -= 1
ops.append(f"pb {rng.randint(1, top)}")
size += 1
ops.append(f"get {size if mode == 'ends' else rng.randint(1, size)}")
print(q)
print("\n".join(ops))
