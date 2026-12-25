# Args: seed n q kmax vmode xmode. Prints one test: "n q", the n stall positions (sorted, distinct), then q
# lines "x k" with 1 <= k <= min(kmax, n); a negative kmax means k = min(-kmax, n) for every visitor. The total
# of all k is kept <= 10^5 by shrinking k when needed.
# Size note: the stated limits are n, q <= 10^5, positions up to 10^9 and a total of 10^5 printed stalls,
# but 10^5 positions of 10 digits are 1.1 MB in the input alone, and 10^5 printed 10-digit positions are
# another 1.1 MB of output, far over the 900 KB cap. So the largest tests use positions of at most 6 digits
# (vmode short), and the tests with 10-digit positions stop at about 3 * 10^4 stalls and 3 * 10^4 printed.
# vmode (the stall positions):
#   big    - distinct random positions in 1..10^9
#   short  - distinct random positions in 1..max(2n, 99999)
#   even   - 2, 4, 6, ... (every x between 2 stalls is a tie)
#   dense  - 1, 2, ..., n
#   top    - distinct positions near 10^9
#   clump  - 2 tight clumps far apart
# xmode (where the visitors stand):
#   rand   - anywhere in the lane, from just before the first stall to just after the last
#   on     - exactly on a stall
#   tie    - exactly halfway between 2 neighbouring stalls (when that is a whole number)
#   left   - before the first stall
#   right  - after the last stall
#   far    - anywhere in 1..10^9
#   outside - before the first stall or after the last one
#   gap    - around the middle of the widest empty stretch (the chosen window is lopsided)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, kmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
vmode = args[4] if len(args) > 4 else "big"
xmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)
V = 10**9
TOTAL = 10**5

if vmode == "big":
    a = sorted(rng.sample(range(1, V + 1), n))
elif vmode == "short":
    a = sorted(rng.sample(range(1, max(2 * n, 99999) + 1), n))
elif vmode == "even":
    a = [2 * (i + 1) for i in range(n)]
elif vmode == "dense":
    a = list(range(1, n + 1))
elif vmode == "top":
    a = sorted(rng.sample(range(V - 3 * n, V + 1), n))
elif vmode == "clump":
    h = n // 2
    a = sorted(rng.sample(range(1000, 1000 + 3 * n), h)) + sorted(rng.sample(range(V - 3 * n, V + 1), n - h))
else:
    raise SystemExit("unknown vmode " + vmode)


wide = max(range(n - 1), key=lambda i: a[i + 1] - a[i]) if n > 1 else 0


def where():
    if xmode == "outside":
        return rng.randint(1, a[0]) if rng.random() < 0.5 else rng.randint(a[-1], V)
    if xmode == "gap" and n > 1:
        l, r = a[wide], a[wide + 1]
        return rng.choice([(l + r) // 2, (l + r + 1) // 2, rng.randint(l, r), l + 1, r - 1])
    if xmode == "on":
        return rng.choice(a)
    if xmode == "tie" and n > 1:
        for _ in range(20):
            i = rng.randint(0, n - 2)
            if (a[i] + a[i + 1]) % 2 == 0:
                return (a[i] + a[i + 1]) // 2
        return a[rng.randint(0, n - 1)]
    if xmode == "left":
        return rng.randint(1, a[0])
    if xmode == "right":
        return rng.randint(a[-1], V)
    if xmode == "far":
        return rng.randint(1, V)
    return rng.randint(max(1, a[0] - 3), min(V, a[-1] + 3))


left = TOTAL
lines = [f"{n} {q}", " ".join(map(str, a))]
for t in range(q):
    room = left - (q - 1 - t)          # leave at least 1 for every later visitor
    if kmax < 0:
        k = max(1, min(-kmax, n, room))
    else:
        k = rng.randint(1, max(1, min(kmax, n, room)))
    left -= k
    lines.append(f"{where()} {k}")
sys.stdout.write("\n".join(lines) + "\n")
