# Args: seed n k mode. Prints one test. k = 0 means a random k in 1..n.
# Modes:
#   small  - readings 0..20 (the brute checks these)
#   tiny   - readings 0..9: short lines, so n can be 10^5 and input and output stay under 1 MiB
#   big    - readings anywhere in 0..10^9 (keep n <= 50000 so the output stays under 1 MiB)
#   high   - readings near 10^9: the window sum passes 2^31 after 3 readings (breaks a 32-bit sum)
#   maxall - every reading is 10^9 (the largest sums a test of this size can have)
import random
import sys

A = 10 ** 9
args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "small"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)


def reading():
    if mode == "tiny":
        return rng.randint(0, 9)
    if mode == "big":
        return rng.randint(0, A)
    if mode == "high":
        return rng.randint(A - 1000, A)
    if mode == "maxall":
        return A
    return rng.randint(0, 20)


print(n, k)
print(" ".join(str(reading()) for _ in range(n)))
