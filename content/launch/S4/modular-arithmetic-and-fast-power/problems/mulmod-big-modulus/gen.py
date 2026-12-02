# Args: seed q maxm mode. Prints one test: q, then q lines "a b m" with 0 <= a, b < m <= maxm.
# Size note: q is at most 10^4 and a line is at most 57 bytes, so the largest test is about 570 KB.
# Modes:
#   random - m uniform in 1..maxm, a and b uniform in 0..m-1
#   top    - m within 1000 of maxm, a and b in the top 1000 below m (products near m^2)
#   neg    - a = m - x, b = m - y for small x, y (the answer is x * y mod m, easy to break)
#   pow2   - m near a power of 2 (2^59..2^60 region if maxm allows), random a, b
#   small  - m up to 3 * 10^9, so a * b still fits in 64 bits (the plain product works here)
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxm = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
lines = []
for _ in range(q):
    if mode == "top":
        m = rng.randint(max(1, maxm - 1000), maxm)
        a = rng.randint(max(0, m - 1000), m - 1)
        b = rng.randint(max(0, m - 1000), m - 1)
    elif mode == "neg":
        m = rng.randint(max(1, maxm // 2), maxm)
        a = m - rng.randint(1, min(m, 10 ** 6))
        b = m - rng.randint(1, min(m, 10 ** 6))
    elif mode == "pow2":
        p = 1 << (maxm.bit_length() - 1)
        m = rng.randint(max(1, p - 10 ** 6), min(maxm, p + 10 ** 6))
        a = rng.randint(0, m - 1)
        b = rng.randint(0, m - 1)
    elif mode == "small":
        m = rng.randint(1, min(maxm, 3 * 10 ** 9))
        a = rng.randint(0, m - 1)
        b = rng.randint(0, m - 1)
    else:
        m = rng.randint(1, maxm)
        a = rng.randint(0, m - 1)
        b = rng.randint(0, m - 1)
    lines.append(f"{a} {b} {m}")
print(q)
print("\n".join(lines))
