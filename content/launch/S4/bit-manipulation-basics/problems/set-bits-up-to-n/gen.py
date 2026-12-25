# Args: seed q nmode. Prints one test: q, then q lines with 1 integer N each, 1 <= N <= 10^15.
# The full limits fit: 5 * 10^4 lines of at most 17 characters are about 850 KB, and the answers
# (at most about 2.6 * 10^16, 17 digits) make an output under 900 KB.
# nmode (the page counts N):
#   tiny   - 1..20
#   small  - 1..3000
#   pow    - powers of two 2^k, 2^k - 1 and 2^k + 1 with k <= 12
#   powbig - the same with k up to 49 (2^49 < 10^15 < 2^50)
#   int31  - N around 2^31 and 2^32 (breaks 32-bit shifts and 32-bit counts)
#   big    - uniform in 10^14..10^15
#   rand   - uniform in 1..10^15
#   logu   - 10^e for a random real e in 0..15 (every size of N)
#   max    - every N = 10^15 (the largest answer)
#   alt    - N with the bits 1010... or 0101... (the part cycle is under half for every other bit), +- 1
#   top    - N in the last 10^6 values up to 10^15
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
nmode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
M = 10**15


def pick():
    if nmode == "tiny":
        return rng.randint(1, 20)
    if nmode == "small":
        return rng.randint(1, 3000)
    if nmode in ("pow", "powbig"):
        k = rng.randint(0, 12 if nmode == "pow" else 49)
        return max(1, min(M, (1 << k) + rng.choice([-1, 0, 1])))
    if nmode == "int31":
        return (1 << rng.choice([30, 31, 32, 33])) + rng.randint(-1000, 1000)
    if nmode == "big":
        return rng.randint(10**14, M)
    if nmode == "rand":
        return rng.randint(1, M)
    if nmode == "logu":
        return max(1, min(M, int(10 ** rng.uniform(0, 15))))
    if nmode == "alt":
        v = int("10" * 25, 2) >> rng.randint(0, 48)
        return max(1, min(M, v + rng.choice([-1, 0, 0, 1])))
    if nmode == "max":
        return M
    if nmode == "top":
        return rng.randint(M - 10**6, M)
    raise SystemExit("unknown nmode " + nmode)


lines = [str(q)] + [str(pick()) for _ in range(q)]
sys.stdout.write("\n".join(lines) + "\n")
