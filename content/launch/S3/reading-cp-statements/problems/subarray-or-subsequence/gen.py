# Args: seed total mode. Prints one input: t, then t test cases ("n m", the n codes of a, the m codes of b).
# total is the sum of n over all test cases (at most 5000).
# Modes:
#   small    - up to 5 tiny tests with codes 1..3, so every answer comes up (the brute checks these)
#   sub      - b is a block of a: SUBARRAY
#   seq      - b is a subsequence of a with gaps: SUBSEQUENCE (or SUBARRAY by chance)
#   shuffled - b uses codes of a in a changed order: mostly NEITHER, but every code count fits
#   trap     - b's first code appears earlier in a, followed by the wrong code; b is a block further on
#   flat     - 1 test, a is almost all 1s and b is 1 1 ... 1 2: many windows almost match
#   whole    - 1 test with m = n and b = a: SUBARRAY
#   drop1    - 1 test with b = a minus 1 code in the middle: SUBSEQUENCE
#   many     - 1000 tests of n = 5 with codes 1..3 (the largest t)
#   big      - mixed tests with codes up to 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "big"
rng = random.Random(seed)
V = 10**9


def as_sub(a):
    m = rng.randint(1, len(a))
    i = rng.randint(0, len(a) - m)
    return a[i:i + m]


def as_seq(a):
    n = len(a)
    m = rng.randint(1, n)
    idx = sorted(rng.sample(range(n), m))
    return [a[i] for i in idx]


def as_shuffled(a):
    b = as_seq(a)
    if len(b) > 1:
        rng.shuffle(b)
    return b


def split(total, lo, hi):
    sizes = []
    while total > 0:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


tests = []
if mode == "small":
    for _ in range(rng.randint(1, 5)):
        n = rng.randint(1, 8)
        a = [rng.randint(1, 3) for _ in range(n)]
        k = rng.randint(0, 3)
        if k == 0:
            b = as_sub(a)
        elif k == 1:
            b = as_seq(a)
        elif k == 2:
            b = as_shuffled(a)
        else:
            b = [rng.randint(1, 3) for _ in range(rng.randint(1, n))]
        tests.append((a, b))
elif mode == "flat":
    n = total
    a = [1] * n
    a[rng.randint(n // 2, n - 1)] = 2
    m = n // 2
    tests.append((a, [1] * (m - 1) + [2]))
elif mode in ("whole", "drop1"):
    a = [rng.randint(1, V) for _ in range(total)]
    b = a[:]
    if mode == "drop1":
        del b[rng.randint(1, total - 2)]
    tests.append((a, b))
elif mode == "trap":
    for n in split(total, 6, 60):
        if n < 6:
            continue
        m = rng.randint(2, n // 2)
        b = [rng.randint(1, V) for _ in range(m)]
        a = [rng.randint(1, V) for _ in range(n)]
        start = n - m
        a[start:start + m] = b
        a[0] = b[0]
        a[1] = b[1] % V + 1
        tests.append((a, b))
else:
    sizes = [5] * min(1000, total // 5) if mode == "many" else split(total, 1, 300)
    for n in sizes:
        hi = 3 if mode == "many" or rng.random() < 0.3 else V
        a = [rng.randint(1, hi) for _ in range(n)]
        k = {"sub": 0, "seq": 1, "shuffled": 2}.get(mode, rng.randint(0, 3))
        if k == 0:
            b = as_sub(a)
        elif k == 1:
            b = as_seq(a)
        elif k == 2:
            b = as_shuffled(a)
        else:
            b = [rng.randint(1, hi) for _ in range(rng.randint(1, n))]
        tests.append((a, b))
out = [str(len(tests))]
for a, b in tests:
    out.append(f"{len(a)} {len(b)}")
    out.append(" ".join(map(str, a)))
    out.append(" ".join(map(str, b)))
print("\n".join(out))
