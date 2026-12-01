# Args: seed n maxv mode. Prints one test: n, then the n flavour codes a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and codes up to 10^9, but 2 * 10^5 codes of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 999 (at most
# 4 bytes per code), and the tests with codes up to 10^9 use n up to 7 * 10^4.
# Modes:
#   random   - every code uniform in 1..maxv
#   distinct - all codes different (the top count is 1, the answer is "1 1")
#   cycle    - a block of distinct codes repeated: every code ties, every span has the same length,
#              so the earliest start (1) must win
#   late     - random codes, plus code A spread over the whole day and code B packed near the end,
#              both with the top count: B's short span wins, A is the first code to reach the top
#   same     - every code equal (the answer is "n 1")
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "distinct":
    a = list(rng.sample(range(1, maxv + 1), n))
elif mode == "cycle":
    k = max(1, min(maxv, rng.randint(2, 6)))
    block = rng.sample(range(1, maxv + 1), k)
    a = [block[i % k] for i in range(n)]
elif mode == "same":
    a = [rng.randint(1, maxv)] * n
elif mode == "late":
    A, B = rng.sample(range(1, maxv + 1), 2)

    def other():
        while True:
            v = rng.randint(1, maxv)
            if v != A and v != B:
                return v
    t = max(2, n // 6)
    # The other codes stay below t each (maxv >= 8 leaves enough of them), so A and B hold the top.
    cnt = {}
    base = []
    while len(base) < n - 2 * t:
        v = other()
        if cnt.get(v, 0) + 1 < t:
            cnt[v] = cnt.get(v, 0) + 1
            base.append(v)
    m = len(base) + 2 * t
    slots = [None] * m
    # A: spread over the whole day, starting at position 0.
    step = (m - 1) / (t - 1) if t > 1 else 0
    posA = sorted(set(int(round(i * step)) for i in range(t)))
    for p in posA:
        slots[p] = A
    # B: t positions packed near the end, among the free ones.
    free = [i for i in range(m) if slots[i] is None]
    tail = free[-(t + 3):-3] if len(free) >= t + 3 else free[-t:]
    tail = tail[:t]
    for p in tail:
        slots[p] = B
    rest = iter(base)
    for i in range(m):
        if slots[i] is None:
            slots[i] = next(rest)
    a = slots
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(len(a))
print(" ".join(map(str, a)))
