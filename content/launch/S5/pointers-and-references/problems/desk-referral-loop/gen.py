# Args: seed t nmin nmax [mode]. Prints t visits; each has n in nmin..nmax desks and a start s.
# The path from s is built on purpose, then the other desks point anywhere (0 included).
# Modes: rho (default: a tail of new desks, then a loop that does not contain s),
#        loop (s itself is on the loop: the answer is s), self (the path ends in a desk that points to itself),
#        stamp (the path ends at a stamping desk: the answer is -1), random (every next is random, 0 sometimes),
#        mix (each visit picks one of the modes above).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "rho"
rng = random.Random(seed)
MODES = ["rho", "loop", "self", "stamp", "random"]

out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    if m == "rho" and n < 2:
        m = "self"
    desks = list(range(1, n + 1))
    rng.shuffle(desks)
    nxt = [0] * (n + 1)
    for i in range(1, n + 1):
        nxt[i] = rng.choice([0, rng.randint(1, n)])
    plen = rng.randint(1, n)  # desks on the path from s, all different
    path = desks[:plen]
    for a, b in zip(path, path[1:]):
        nxt[a] = b
    last = path[-1]
    if m == "rho":
        if plen < 2:
            path = desks[:2]
            nxt[path[0]] = path[1]
            last = path[1]
            plen = 2
        nxt[last] = path[rng.randint(1, plen - 1)]  # back into the path, but never to s
    elif m == "loop":
        nxt[last] = path[0]
    elif m == "self":
        nxt[last] = last
    elif m == "stamp":
        nxt[last] = 0
    # random: leave nxt[last] as it is
    out.append(f"{n} {path[0]}")
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
