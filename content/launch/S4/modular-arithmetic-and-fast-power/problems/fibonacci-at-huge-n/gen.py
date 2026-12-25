# Args: seed q mode. Prints one test: "q", then q lines, each with 1 integer n.
# Size note: q <= 2 * 10^4 lines of at most 20 bytes is about 400 KB, so the largest tests reach every stated
# limit at once.
# mode (how n is drawn):
#   rand   - n in 0..10^18
#   big    - n in 10^18 - 10^6..10^18
#   bits   - n = 2^k - 1 for k in 50..59 (every bit is 1: the most matrix products), plus random n near 10^18
#   tiny   - n in 0..100
#   small  - n in 0..2000
#   mid    - n in 0..50000
#   period - n = k * 1000000008 (F(n) mod 1000000007 = 0) or k * 2000000016 + 1 or k * 2000000016 - 1 (both give 1)
#   fermat - n = k * 1000000006 + d or k * 1000000007 + d with small d (catches n reduced mod M - 1 or mod M)
#   int32  - n = k * 2^32 + d with small d (catches n kept in 32 bits)
#   mixed  - each n from rand, big, period or tiny
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
TOP = 10**18
ALPHA, PISANO = 1000000008, 2000000016


def one(m):
    if m == "rand":
        return rng.randint(0, TOP)
    if m == "big":
        return rng.randint(TOP - 10**6, TOP)
    if m == "bits":
        return rng.choice([(1 << rng.randint(50, 59)) - 1, rng.randint(TOP - 10**9, TOP)])
    if m == "tiny":
        return rng.randint(0, 100)
    if m == "small":
        return rng.randint(0, 2000)
    if m == "mid":
        return rng.randint(0, 50000)
    if m == "period":
        kind = rng.randint(0, 2)
        if kind == 0:
            return ALPHA * rng.randint(1, TOP // ALPHA)
        k = rng.randint(1, TOP // PISANO - 1)
        return k * PISANO + (1 if kind == 1 else -1)
    if m == "fermat":
        base = rng.choice([1000000006, 1000000007])
        return base * rng.randint(1, TOP // base - 1) + rng.randint(0, 50)
    if m == "int32":
        return (rng.randint(1, TOP // 2**32 - 1) << 32) + rng.randint(0, 50)
    if m == "mixed":
        return one(rng.choice(["rand", "big", "period", "tiny"]))
    raise SystemExit("unknown mode " + m)


lines = [str(q)] + [str(one(mode)) for _ in range(q)]
sys.stdout.write("\n".join(lines) + "\n")
