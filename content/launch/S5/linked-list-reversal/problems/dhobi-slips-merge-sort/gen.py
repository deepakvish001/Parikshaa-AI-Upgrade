# Args: seed t nmin nmax vmax [mode]. Prints t wires of slips: n, then the n room numbers in wire order.
# Modes: random (default: room numbers in 0..vmax), sorted (already in order), reverse (in reverse order),
#        ties (room numbers in 0..3, so many slips share a room), equal (every slip has the same room),
#        mix (each wire picks one of the modes above).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax, vmax = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
MODES = ["random", "sorted", "reverse", "ties", "equal"]

out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    if m == "ties":
        v = [rng.randint(0, min(3, vmax)) for _ in range(n)]
    elif m == "equal":
        x = rng.randint(0, vmax)
        v = [x] * n
    else:
        v = [rng.randint(0, vmax) for _ in range(n)]
        if m == "sorted":
            v.sort()
        elif m == "reverse":
            v.sort(reverse=True)
    out.append(str(n))
    out.append(" ".join(map(str, v)))
print("\n".join(out))
