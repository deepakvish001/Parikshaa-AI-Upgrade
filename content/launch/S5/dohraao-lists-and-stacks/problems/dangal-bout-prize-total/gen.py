# Args: seed n lo hi [mode]. Prints one test: n strengths in lo..hi.
# Modes: random (default), inc (non-decreasing), dec (non-increasing), equal (all the same),
#        valley (down then up), mountain (up then down), zigzag (small and big in turn),
#        few (only 3 different values, many ties), top (every value near hi),
#        cliffs (runs that go down, each closed by a much stronger wrestler, so one newcomer
#        pops a whole run and the weaker neighbour keeps switching).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "inc":
    s = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "dec":
    s = sorted((rng.randint(lo, hi) for _ in range(n)), reverse=True)
elif mode == "equal":
    v = rng.randint(lo, hi)
    s = [v] * n
elif mode == "valley":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
    s = a[0::2][::-1] + a[1::2]
elif mode == "mountain":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
    s = a[0::2] + a[1::2][::-1]
elif mode == "zigzag":
    s = [rng.randint(lo, lo + (hi - lo) // 10) if i % 2 else rng.randint(hi - (hi - lo) // 10, hi) for i in range(n)]
elif mode == "few":
    vals = [rng.randint(lo, hi) for _ in range(3)]
    s = [rng.choice(vals) for _ in range(n)]
elif mode == "cliffs":
    s = []
    while len(s) < n:
        run = sorted((rng.randint(lo, hi) for _ in range(rng.randint(2, 30))), reverse=True)
        s.extend(run[1:] + [run[0]])
    s = s[:n]
elif mode == "top":
    s = [rng.randint(max(lo, hi - 1000), hi) for _ in range(n)]
else:
    s = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, s)))
