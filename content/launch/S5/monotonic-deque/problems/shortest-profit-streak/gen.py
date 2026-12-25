# Args: seed t n k maxa [mode]. Prints one test file with t test cases of n days each
# (n = 0: a random n in 1..15 per case). Values lie in -maxa..maxa.
# k > 0 is used as it is. k = 0 picks the sum of a random streak when it is positive (an answer
# exists), else a random k in 1..2 * maxa. k = -1 makes k one more than the sum of all gains,
# so there is no answer. k = -2 picks a random k in 1..3 * maxa.
# Modes: random (default), big (gains only, maxa / 2..maxa: prefix sums pass 2^31),
#        trap (small gains with rare big losses: the plain two-pointer window fails),
#        wave (a short pattern repeated: many equally short streaks), neg (losses with rare big gains),
#        zigzag (+x then -(x - 1): the total climbs slowly with many dips), ones (every value is maxa).
# Mode head: only the first days reach k (k0 > 0), so the answer starts on day 1.
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxa = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def values(n):
    if mode == "head":
        m = min(n, -(-k0 // maxa))
        return [maxa] * m + [-rng.randint(0, maxa) for _ in range(n - m)]
    elif mode == "ones":
        return [maxa] * n
    if mode == "big":
        return [rng.randint(maxa // 2, maxa) for _ in range(n)]
    if mode == "trap":
        return [-rng.randint(maxa // 2, maxa) if rng.random() < 0.08 else rng.randint(0, maxa // 10 + 1) for _ in range(n)]
    if mode == "wave":
        pat = [rng.randint(-maxa, maxa) for _ in range(rng.randint(2, 5))]
        return [pat[i % len(pat)] for i in range(n)]
    if mode == "neg":
        return [rng.randint(maxa // 2, maxa) if rng.random() < 0.05 else -rng.randint(0, maxa) for _ in range(n)]
    if mode == "zigzag":
        out = []
        for i in range(n):
            x = rng.randint(2, maxa)
            out.append(x if i % 2 == 0 else -(x - 1))
        return out
    return [rng.randint(-maxa, maxa) for _ in range(n)]


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 15)
    a = values(n)
    if k0 > 0:
        k = k0
    elif k0 == 0:
        l = rng.randint(0, n - 1)
        r = rng.randint(l, n - 1)
        s = sum(a[l:r + 1])
        k = s if s >= 1 else rng.randint(1, 2 * maxa)
    elif k0 == -1:
        k = sum(x for x in a if x > 0) + 1
    else:
        k = rng.randint(1, 3 * maxa)
    k = max(1, min(k, 10**10))
    lines.append(f"{n} {k}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
