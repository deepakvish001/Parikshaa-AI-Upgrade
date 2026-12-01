# Args: seed t nmin nmax [mode]. Prints t queues; each has n in nmin..nmax students
# (n h, then v[1..n], then next[1..n]) with roti counts 1..10^6.
# Modes: random (default: shuffled queue), straight (queue 1..n), backward (queue n..1),
#        even (n made even when possible), odd (n made odd), small (values 1..3), mix (each queue picks a mode).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "straight", "backward", "even", "odd", "small"]

out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    if m == "even" and n % 2 == 1:
        n = n - 1 if n - 1 >= max(nmin, 1) else n + 1 if n + 1 <= nmax else n
    if m == "odd" and n % 2 == 0:
        n = n - 1 if n - 1 >= max(nmin, 1) else n + 1 if n + 1 <= nmax else n
    order = list(range(1, n + 1))
    if m == "backward":
        order.reverse()
    elif m != "straight":
        rng.shuffle(order)
    top = 3 if m == "small" else 1000000
    v = [rng.randint(1, top) for _ in range(n)]
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {order[0]}")
    out.append(" ".join(map(str, v)))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
