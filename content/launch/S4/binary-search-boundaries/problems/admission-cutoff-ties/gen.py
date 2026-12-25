# Args: seed n q smode kmode. Prints one test: "n q", the n scores in non-increasing order, then the
# q seat counts k on one line.
# Size note: the stated limits are n <= 2 * 10^5, q <= 2 * 10^5 and scores up to 10^9, but a test at all
# 3 limits at once would be far over the 900 KB input cap. So the tests with n = 2 * 10^5 use 1-digit
# scores (smode digit/few/one), the test with q = 2 * 10^5 has n = 9 (so each k and each output line is short), and the
# tests with scores near 10^9 stop at about 6 * 10^4 students.
# smode (the scores, sorted into non-increasing order after they are drawn):
#   rand     - random in 0..10^9 (almost no ties)
#   distinct - n different scores (every tie count is 1)
#   digit    - random in 0..9 (blocks of about n / 10 tied students)
#   few      - random in 0..2 (blocks of about n / 3)
#   one      - every student has the same 1-digit score (one block of n)
#   blocks   - 2..6 distinct values in 0..1000, random block sizes
#   high     - random in 10^9 - 5..10^9 (ties at the top of the range)
#   zero     - a few positive scores, then a long tail of 0
#   stairs   - consecutive integers, each held by 1..3 students (the values v - 1 and v + 1 are always there)
# kmode (the seat counts):
#   rand     - k uniform in 1..n
#   first    - k = 1
#   last     - k = n
#   inner    - k is inside its tie block, never its first rank (catches counting only downwards)
#   all      - k = 1, 2, ..., n, 1, 2, ... in order
#   edges    - k is the first or the last rank of a tie block (off-by-one at either end of the block)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
smode = args[3] if len(args) > 3 else "rand"
kmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
B = 10**9

if smode == "rand":
    a = [rng.randint(0, B) for _ in range(n)]
elif smode == "distinct":
    a = rng.sample(range(0, B + 1), n)
elif smode == "digit":
    a = [rng.randint(0, 9) for _ in range(n)]
elif smode == "few":
    a = [rng.randint(0, 2) for _ in range(n)]
elif smode == "one":
    a = [rng.randint(0, 9)] * n
elif smode == "blocks":
    vals = rng.sample(range(0, 1001), rng.randint(2, 6))
    a = [rng.choice(vals) for _ in range(n)]
elif smode == "high":
    a = [rng.randint(B - 5, B) for _ in range(n)]
elif smode == "zero":
    k0 = max(1, n // 20)
    a = [rng.randint(1, 100) for _ in range(k0)] + [0] * (n - k0)
elif smode == "stairs":
    v, a = rng.randint(n, B), []
    while len(a) < n:
        a += [v] * rng.randint(1, 3)
        v -= 1
    a = a[:n]
else:
    raise SystemExit("unknown smode " + smode)
a.sort(reverse=True)

start = [0] * n   # start[i] = first index of the tie block of i
for i in range(1, n):
    start[i] = start[i - 1] if a[i] == a[i - 1] else i
inner = [i + 1 for i in range(n) if start[i] != i]
edges = [i + 1 for i in range(n) if start[i] == i or i == n - 1 or a[i + 1] != a[i]]

ks = []
for j in range(q):
    if kmode == "first":
        ks.append(1)
    elif kmode == "last":
        ks.append(n)
    elif kmode == "inner" and inner:
        ks.append(rng.choice(inner))
    elif kmode == "edges":
        ks.append(rng.choice(edges))
    elif kmode == "all":
        ks.append(j % n + 1)
    else:
        ks.append(rng.randint(1, n))

sys.stdout.write(f"{n} {q}\n" + " ".join(map(str, a)) + "\n" + " ".join(map(str, ks)) + "\n")
