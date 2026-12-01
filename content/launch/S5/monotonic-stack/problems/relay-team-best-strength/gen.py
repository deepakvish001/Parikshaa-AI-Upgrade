# Args: seed n maxs [mode]. Prints one test: n stamina values (1 <= s <= maxs).
# mode: random (default), equal (all the same), inc (rising), dec (falling), few (values 1..3),
#       big (all equal to maxs: the largest strength), valley (falls then rises), dip (all large, one tiny value),
#       blocks (runs of equal values).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxs = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "equal":
    v = rng.randint(1, maxs)
    s = [v] * n
elif mode == "big":
    s = [maxs] * n
elif mode == "inc":
    s = sorted(rng.randint(1, maxs) for _ in range(n))
elif mode == "dec":
    s = sorted((rng.randint(1, maxs) for _ in range(n)), reverse=True)
elif mode == "few":
    s = [rng.randint(1, min(3, maxs)) for _ in range(n)]
elif mode == "valley":
    a = sorted((rng.randint(1, maxs) for _ in range(n // 2)), reverse=True)
    b = sorted(rng.randint(1, maxs) for _ in range(n - n // 2))
    s = a + b
elif mode == "dip":
    s = [rng.randint(max(1, maxs - maxs // 10), maxs) for _ in range(n)]
    s[rng.randrange(n)] = 1
elif mode == "blocks":
    s = []
    while len(s) < n:
        s += [rng.randint(1, maxs)] * rng.randint(1, 30)
    s = s[:n]
else:
    s = [rng.randint(1, maxs) for _ in range(n)]
print(n)
print(" ".join(map(str, s)))
