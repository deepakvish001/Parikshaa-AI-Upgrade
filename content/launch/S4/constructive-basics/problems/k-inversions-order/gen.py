# Args: seed t nlo nhi mode. Prints one test: t, then t lines "n k" with n uniform in nlo..nhi.
# The caller keeps t * nhi <= 10^5 (the sum of n). Let M = n(n-1)/2, the most pairs of n students.
# Size note: the output is the big part (up to 10^5 numbers of up to 6 digits, about 590 KB), so the
# stated limit is n <= 10^5 rather than 2 * 10^5; the input is always small.
# mode (how k is chosen in each case):
#   rand  - k uniform in 0..M
#   zero  - k = 0
#   max   - k = M (the reversed line)
#   near  - k = M - small (a few pairs short of reversed)
#   over  - k = M + 1 .. up to 10^10 (the answer is -1)
#   int   - k between 704982705 and M: catches M computed in 32-bit int when n = 10^5
#   low   - k uniform in 0..n (only the pivot step matters)
#   mix   - each case picks one of the modes above at random
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
LIM = 10**10


def pick(n, md):
    M = n * (n - 1) // 2
    if md == "rand":
        return rng.randint(0, M)
    if md == "zero":
        return 0
    if md == "max":
        return M
    if md == "near":
        return max(0, M - rng.randint(1, min(M, 2 * n) if M > 0 else 1))
    if md == "over":
        return rng.choice([M + 1, rng.randint(M + 1, min(LIM, M + 50)), rng.randint(M + 1, LIM)])
    if md == "int":
        return rng.randint(min(M, 704982705), M)
    if md == "low":
        return rng.randint(0, min(M, n))
    raise SystemExit("unknown mode " + md)


lines = [str(t)]
for _ in range(t):
    n = rng.randint(nlo, nhi)
    md = rng.choice(["rand", "rand", "zero", "max", "near", "over", "low"]) if mode == "mix" else mode
    lines.append(f"{n} {pick(n, md)}")
sys.stdout.write("\n".join(lines) + "\n")
