# Args: seed t nmin nmax [mode]. Prints t batting orders; each has n in nmin..nmax players in a random
# order (head + next[]) and registration numbers in 1..100000.
# Modes: random (default), odd (n is always odd), even (n is always even),
#        inorder (the order is 1, 2, ..., n, so player numbers and places agree),
#        reverse (the order is n, n - 1, ..., 1), small (numbers 1..9, so many repeat).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

out = [str(t)]
for _ in range(t):
    n = rng.randint(nmin, nmax)
    if mode == "odd" and n % 2 == 0:
        n = n - 1 if n > nmin else n + 1
    if mode == "even" and n % 2 == 1:
        n = n - 1 if n > nmin else n + 1
    order = list(range(1, n + 1))
    if mode == "reverse":
        order.reverse()
    elif mode != "inorder":
        rng.shuffle(order)
    top = 9 if mode == "small" else 100000
    val = [0] + [rng.randint(1, top) for _ in range(n)]
    nxt = [0] * (n + 1)
    for k, b in enumerate(order):
        nxt[b] = order[k + 1] if k + 1 < n else 0
    out.append(f"{n} {order[0]}")
    out.append(" ".join(map(str, val[1:])))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
