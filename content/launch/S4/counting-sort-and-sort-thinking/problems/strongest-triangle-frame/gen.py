# Args: seed n q vmode V qmode. Prints one test: "n q", the n stick lengths, then the q limits x.
# Size note: the stated limits are n, q <= 10^5 and lengths, limits <= 10^9, but a test at all 3 limits
# at once (2 * 10^5 numbers of 11 bytes) would be far over the 900 KB input cap. So the tests with
# n = q = 10^5 use short numbers (V = 999), and the tests with lengths near 10^9 stop at about
# 3.5 * 10^4 sticks and 3.5 * 10^4 limits.
# vmode (the stick lengths, all in 1..V):
#   rand   - uniform in 1..V
#   dup    - only a few different lengths, many repeats
#   big    - uniform in V - V // 4 .. V (with V = 10^9 every perimeter passes 2^31 - 1)
#   allmax - every stick is V
#   fib    - a chain where each length is the sum of the 2 before it (every neighbour triple is flat),
#            started from 2 random small lengths; n is cut to the chain length that fits in V
#   spikes - most sticks are short, and the longest ones grow like a chain, so the 3 longest sticks
#            under a big limit never make a frame (catches "only look at the 3 longest")
#   flat   - short sticks where the best neighbour triple is often flat (a + b = c)
# qmode (the limits x, all in 1..V):
#   rand   - uniform in 1..V
#   stick  - x is a stick length, or 1 more or 1 less (catches < instead of <=)
#   max    - every x is V
#   low    - x in 1..(the 3rd shortest stick + 2): mostly 0 answers
#   mix    - half rand, half stick
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "rand"
V = int(args[4]) if len(args) > 4 else 10**9
qmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)

if vmode == "rand":
    a = [rng.randint(1, V) for _ in range(n)]
elif vmode == "dup":
    pool = [rng.randint(1, V) for _ in range(max(1, min(6, V)))]
    a = [rng.choice(pool) for _ in range(n)]
elif vmode == "big":
    a = [rng.randint(V - V // 4, V) for _ in range(n)]
elif vmode == "allmax":
    a = [V] * n
elif vmode == "fib":
    f = sorted([rng.randint(1, 3), rng.randint(1, 3)])
    while f[-1] + f[-2] <= V:
        f.append(f[-1] + f[-2])
    a = f[:n]
    rng.shuffle(a)
elif vmode == "spikes":
    m = min(n, 25)
    base = max(3, V // 10**5)
    a = [rng.randint(1, base) for _ in range(n - m)]
    s1, s2 = base + rng.randint(1, base), 2 * base + rng.randint(1, base)
    chain = [s1, s2]
    while len(chain) < m:
        nxt = chain[-1] + chain[-2] + rng.randint(0, 2)
        if nxt > V:
            break
        chain.append(nxt)
    a += chain
    while len(a) < n:
        a.append(rng.randint(1, base))
    rng.shuffle(a)
elif vmode == "flat":
    a = []
    while len(a) < n:
        x = rng.randint(1, max(1, V // 2))
        y = rng.randint(1, max(1, V // 2))
        a += [x, y, min(V, x + y)]
    a = a[:n]
    rng.shuffle(a)
else:
    raise SystemExit("unknown vmode " + vmode)
n = len(a)
srt = sorted(a)


def limit():
    if qmode == "max":
        return V
    if qmode == "low":
        top = srt[min(2, n - 1)] + 2
        return rng.randint(1, min(V, top))
    if qmode == "stick" or (qmode == "mix" and rng.random() < 0.5):
        x = rng.choice(a) + rng.randint(-1, 1)
        return max(1, min(V, x))
    return rng.randint(1, V)


xs = [limit() for _ in range(q)]
sys.stdout.write(f"{n} {q}\n" + " ".join(map(str, a)) + "\n" + " ".join(map(str, xs)) + "\n")
