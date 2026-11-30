# Args: seed n q mode. Prints one test: n different book ids, then q operations.
# Modes:
#   random  - rotl, rotr and rev mixed, k anywhere in 1..10^9
#   small   - n up to 8, k up to 20 (the brute checks these)
#   rotate  - only rotl and rotr, many k that are multiples of n or n +- 1
#   reverse - only rev, many short ranges (r = l or r = l + 1) and full ranges
#   anti    - like random, but every k is close to 10^9
#             (rotating 1 step at a time, k times, is far too slow)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
K = 10**9
books = rng.sample(range(1, 10**9 + 1), n)


def pick_k():
    if mode == "small":
        return rng.randint(1, 20)
    if mode == "anti":
        return rng.randint(K - 1000, K)
    r = rng.random()
    if mode == "rotate" and r < 0.4:
        return max(1, min(K, n * rng.randint(1, 5) + rng.choice((-1, 0, 1))))
    if r < 0.5:
        return rng.randint(1, K)
    return rng.randint(1, 3 * n)


ops = []
for _ in range(q):
    if mode == "rotate":
        kind = rng.choice(("rotl", "rotr"))
    elif mode == "reverse":
        kind = "rev"
    else:
        kind = rng.choice(("rotl", "rotr", "rev"))
    if kind == "rev":
        r = rng.random()
        if r < 0.2:
            l = rng.randint(1, n)
            rr = min(n, l + rng.choice((0, 1)))
        elif r < 0.3:
            l, rr = 1, n
        else:
            l, rr = sorted((rng.randint(1, n), rng.randint(1, n)))
        ops.append(f"rev {l} {rr}")
    else:
        ops.append(f"{kind} {pick_k()}")
lines = [f"{n} {q}", " ".join(map(str, books))] + ops
print("\n".join(lines))
