# Args: seed n mode. Prints one test: "n", then the n shelf labels a[1..n].
# Size note: the stated limits are n <= 10^5 and |a[i]| <= 10^9, but 10^5 labels of 11 characters each would be
# about 1.1 MB, over the 900 KB input cap. So the tests with n near 10^5 use labels of at most 7 characters
# (values in about -2n..2n), and the tests with labels near +-10^9 on most shelves stop at 6 * 10^4 labels.
# mode (the labels):
#   perm     - 1..n shuffled: every number 1..n is used, the answer is n + 1
#   desc     - n, n - 1, ..., 1: the answer is n + 1 (the slowest order for "try 1, 2, 3, ..." scans)
#   gap      - 1..n shuffled, then 1 value k is overwritten by junk (a repeat, 0, a negative or a number > n);
#              the answer is k
#   gaplate  - like gap, but k is in the last 1% of 1..n: the answer is large
#   dup      - random in 1..n: many repeats
#   mixed    - random in -n..2n
#   huge     - mostly random in -10^9..10^9, plus a few small positives
#   ones     - every label is 1: the answer is 2 (a repeat on every shelf)
#   nonpos   - every label is 0 or negative (about 30% of them down to -10^9; still under 850 KB): the answer is 1
#   above    - every label is greater than n: the answer is 1
#   pairs    - 1..k each twice (k = n // 2), shuffled: the answer is k + 1
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mixed"
rng = random.Random(seed)
V = 10**9


def junk(k):
    c = rng.randint(0, 3)
    if c == 0 and n > 1:
        x = rng.randint(1, n)
        while x == k:
            x = rng.randint(1, n)
        return x
    if c == 1:
        return 0
    if c == 2:
        return -rng.randint(1, 2 * n)
    return rng.randint(n + 1, 2 * n + 1)


if mode in ("perm", "gap", "gaplate"):
    a = list(range(1, n + 1))
    rng.shuffle(a)
    if mode != "perm":
        k = rng.randint(1, n) if mode == "gap" else rng.randint(max(1, n - n // 100), n)
        a[a.index(k)] = junk(k)
elif mode == "desc":
    a = list(range(n, 0, -1))
elif mode == "dup":
    a = [rng.randint(1, n) for _ in range(n)]
elif mode == "mixed":
    a = [rng.randint(-n, 2 * n) for _ in range(n)]
elif mode == "huge":
    a = [rng.randint(-V, V) for _ in range(n)]
    for _ in range(min(n, 5)):
        a[rng.randrange(n)] = rng.randint(1, 4)
    for _ in range(min(n, 3)):
        a[rng.randrange(n)] = rng.choice([V, -V])
elif mode == "ones":
    a = [1] * n
elif mode == "nonpos":
    a = [rng.randint(-V, 0) if rng.random() < 0.3 else rng.randint(-n, 0) for _ in range(n)]
elif mode == "above":
    a = [rng.randint(n + 1, 2 * n + 5) for _ in range(n)]
elif mode == "pairs":
    k = max(1, n // 2)
    a = [x for x in range(1, k + 1) for _ in range(2)]
    while len(a) < n:
        a.append(rng.randint(1, k))
    rng.shuffle(a)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
