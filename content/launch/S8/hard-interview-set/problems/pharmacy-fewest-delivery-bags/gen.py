import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
# Args: seed n mode. Modes: mix, clash (many pairs), heavy (weights past 32 bits), free (one
# bag is enough), reversed (pairs written larger number first), exact (loads that fill the
# bags to the last gram), huge (the largest cap), crown (two groups that clash crosswise)
# trap (n picks a small shelf where the lightest last bag is not the one to keep)
TRAPS = {
    6: (28, [9, 6, 5, 7, 9, 2], "1-2 2-5 3-6 4-6"),
    7: (16, [1, 6, 4, 4, 5, 1, 1], "1-3 1-5 2-7 4-7 6-7"),
    8: (7, [2, 1, 2, 2, 2, 1, 2, 1], "1-2 1-4 1-7 2-3 2-4 3-4 3-5 4-6 5-7 5-8 6-7 6-8 7-8"),
    9: (3, [1] * 9, "1-3 1-8 1-9 2-6 2-8 3-4 3-6 3-9 4-7 4-9 5-9 6-8 7-8"),
}
if mode == "trap":
    cap, w, text = TRAPS[n]
    print(n, len(text.split()), cap)
    print(*w)
    for p in text.split():
        print(*p.split("-"))
    sys.exit()
if mode in ("reversed", "exact", "huge", "crown"):
    pairs = []
    if mode == "exact":
        cap = 1000
        w = []
        while len(w) < n:
            size = min(rng.randint(2, 4), n - len(w))
            cuts = sorted(rng.sample(range(100, 900), size - 1))
            w += [b - a for a, b in zip([0] + cuts, cuts + [cap])]
        rng.shuffle(w)
    elif mode == "huge":
        cap = 10**10
        w = [10**9] * n
        if n > 11:
            w[0] = w[1] = 5 * 10**8
    elif mode == "crown":
        cap = 100
        w = [1] * n
        pairs = [(2 * i + 1, 2 * j + 2) for i in range(n // 2) for j in range(n // 2) if i != j]
    else:
        w = arr(n, 1, 5)
        cap = sum(w)
        pairs = [(b, a) for a in range(1, n + 1) for b in range(a + 1, n + 1) if rng.random() < 0.4]
    print(n, len(pairs), cap)
    print(*w)
    for p in pairs:
        print(*p)
    sys.exit()
if mode == "heavy":
    w = arr(n, 3 * 10**8, 10**9)
    cap = rng.randint(2 * 10**9, 5 * 10**9)
    cap = max(cap, max(w))
elif mode == "free":
    w = arr(n, 1, 3)
    cap = 100
else:
    w = arr(n, 1, 30)
    cap = rng.randint(max(w), max(w) * 3)
pool = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
rate = {"free": 0.0, "clash": 0.5, "heavy": 0.1}.get(mode, 0.15)
pairs = [p for p in pool if rng.random() < rate]
print(n, len(pairs), cap)
print(*w)
for p in pairs:
    print(*p)
