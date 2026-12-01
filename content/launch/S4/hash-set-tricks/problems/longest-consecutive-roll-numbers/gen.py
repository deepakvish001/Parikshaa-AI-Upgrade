# Args: seed n maxv mode. Prints one test: n, then the n roll numbers a[1..n].
# Size note: the statement allows n up to 10^5 and roll numbers up to 10^9, but 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 10^5 use maxv up to 10^6
# (at most 8 bytes per value), and the tests with roll numbers up to 10^9 use n up to 7 * 10^4.
# Modes (every list is shuffled at the end):
#   random  - every roll number uniform in 1..maxv (short runs when maxv is large, long ones when small)
#   blocks  - runs of random lengths 1..40 separated by gaps of 1 or 2 missing numbers, with repeats
#   longrun - n different numbers base, base + 1, ..., base + n - 1: one run of length n
#   onerun  - one run of length n // 2 at a random base, the rest random in 1..maxv
#   duprun  - the longest run has every number 2 or 3 times; shorter runs have no repeats
#   repstart- a run of length n // 2, and the first number of that run repeated n - n // 2 times
#   toprun  - short runs low down, and the longest run ends at maxv (the largest roll number)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def run_at(base, length):
    return list(range(base, base + length))


if mode == "blocks":
    a = []
    v = rng.randint(1, max(1, maxv // 4))
    while len(a) < n:
        length = rng.randint(1, 40)
        for x in run_at(v, length):
            if x > maxv or len(a) >= n:
                break
            a.append(x)
            if rng.random() < 0.2 and len(a) < n:
                a.append(x)
        v += length + rng.randint(1, 2)
        if v > maxv:
            v = rng.randint(1, max(1, maxv // 4))
elif mode == "longrun":
    base = rng.randint(1, maxv - n + 1)
    a = run_at(base, n)
elif mode == "onerun":
    half = n // 2
    base = rng.randint(1, maxv - half + 1)
    a = run_at(base, half) + [rng.randint(1, maxv) for _ in range(n - half)]
elif mode == "duprun":
    # The long run sits at the bottom, shorter clean runs above it with a gap of 1 missing number.
    long_len = n // 5
    a = []
    for x in run_at(1, long_len):
        a += [x] * rng.randint(2, 3)
    v = long_len + 2
    while len(a) < n:
        length = rng.randint(1, max(1, long_len - 1))
        a += run_at(v, min(length, n - len(a)))
        v += length + 1
    a = a[:n]
elif mode == "repstart":
    half = n // 2
    base = rng.randint(1, maxv - half + 1)
    a = run_at(base, half) + [base] * (n - half)
elif mode == "toprun":
    long_len = max(2, n // 3)
    a = run_at(maxv - long_len + 1, long_len)
    v = 1
    while len(a) < n:
        length = rng.randint(1, max(1, long_len - 1))
        a += run_at(v, min(length, n - len(a)))
        v += length + 1 + rng.randint(0, 3)
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
rng.shuffle(a)
print(n)
print(" ".join(map(str, a)))
