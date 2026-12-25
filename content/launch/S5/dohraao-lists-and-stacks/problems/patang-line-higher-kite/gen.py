# Args: seed n hi [mode] [order]. Prints one test: n kites on one string, heights in 1..hi.
# mode (heights along the string): random (default); falling (never higher later: a walk ahead
#   goes to the end for every kite); rising; flat (all equal); steps (long runs of equal
#   heights, then a jump); zigzag; peaks (long falling runs, each ended by a kite higher than
#   the whole run, so one kite answers many waiting ones across long gaps).
# order: shuffle (default: kite numbers in random order along the string), inorder (1, 2, ..., n),
#   reverse (n, ..., 1).
import random
import sys

args = sys.stdin.readline().split()
seed, n, hi = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
order = args[4] if len(args) > 4 else "shuffle"
rng = random.Random(seed)

if mode == "falling":
    along = sorted((rng.randint(1, hi) for _ in range(n)), reverse=True)
elif mode == "rising":
    along = sorted(rng.randint(1, hi) for _ in range(n))
elif mode == "flat":
    v = rng.randint(1, hi)
    along = [v] * n
elif mode == "steps":
    along = []
    v = rng.randint(1, max(1, hi // 2))
    while len(along) < n:
        along.extend([v] * rng.randint(1, 8))
        v = rng.randint(1, hi)
    along = along[:n]
elif mode == "peaks":
    along = []
    while len(along) < n:
        run = sorted((rng.randint(1, hi) for _ in range(rng.randint(2, 2000))), reverse=True)
        along.extend(run[1:] + [run[0]])
    along = along[:n]
elif mode == "zigzag":
    along = [rng.randint(1, max(1, hi // 10)) if i % 2 else rng.randint(max(1, hi - hi // 10), hi) for i in range(n)]
else:
    along = [rng.randint(1, hi) for _ in range(n)]

ids = list(range(1, n + 1))
if order == "shuffle":
    rng.shuffle(ids)
elif order == "reverse":
    ids.reverse()
nxt = [0] * (n + 1)
h = [0] * (n + 1)
for pos in range(n):
    h[ids[pos]] = along[pos]
    nxt[ids[pos]] = ids[pos + 1] if pos + 1 < n else 0
print(n, ids[0])
print(" ".join(map(str, nxt[1:])))
print(" ".join(map(str, h[1:])))
