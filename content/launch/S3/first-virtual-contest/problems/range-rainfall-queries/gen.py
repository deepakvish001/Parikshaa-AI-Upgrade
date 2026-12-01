# Args: seed n q mode. Prints one input: "n q", the n readings, then q lines "l r".
# Modes:
#   small - n and q up to 10, many dry days, readings up to 20 (sometimes up to 10^9); the brute checks these
#   mixed - about 35% dry days, the rest from 1 digit up to 10^9 (keeps big files under 1 MiB)
#   huge  - every reading 10^9 or close: any total of 3 or more days passes 2^31 - 1
#   dry   - mostly dry days with a few wet islands: many questions see no wet day at all
#   point - every question has l = r
#   long  - readings 0..9 and every question covers almost all days (the O(n * q) loop is slow)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "mixed"
rng = random.Random(seed)

if mode == "small":
    n, q = rng.randint(1, 10), rng.randint(1, 10)


def reading():
    if mode == "small":
        if rng.random() < 0.4:
            return 0
        return rng.randint(1, 10**9) if rng.random() < 0.1 else rng.randint(1, 20)
    if mode == "huge":
        return 10**9 - rng.randint(0, 9)
    if mode == "dry":
        return 0 if rng.random() < 0.97 else rng.randint(1, 10**9)
    if mode == "long":
        return rng.randint(0, 9)
    if rng.random() < 0.35:
        return 0
    return rng.randint(1, 10 ** rng.randint(1, 9))


a = [reading() for _ in range(n)]
out = [f"{n} {q}", " ".join(map(str, a))]
for _ in range(q):
    if mode == "point":
        l = r = rng.randint(1, n)
    elif mode == "long":
        l, r = rng.randint(1, 50), rng.randint(n - 49, n) if n > 100 else n
        l = min(l, r)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    out.append(f"{l} {r}")
print("\n".join(out))
