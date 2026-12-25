# Args: seed t nmin nmax [mode]. Prints t relay lists (n h, then next[]), each with n in nmin..nmax runners.
# Modes: random (default: a shuffled list), straight (the list is 1, 2, ..., n), odd (n is odd when possible),
#        even (n is even when possible), down (the list is n, n - 1, ..., 1), mix (each list picks one of the modes above).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "straight", "odd", "even"]

out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    if m == "odd" and n % 2 == 0:
        n = n - 1 if n - 1 >= nmin else n + 1 if n + 1 <= nmax else n
    if m == "even" and n % 2 == 1:
        n = n + 1 if n + 1 <= nmax else n - 1 if n - 1 >= max(nmin, 1) else n
    order = list(range(1, n + 1))
    if m == "down":
        order.reverse()
    elif m != "straight":
        rng.shuffle(order)
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {order[0]}")
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
