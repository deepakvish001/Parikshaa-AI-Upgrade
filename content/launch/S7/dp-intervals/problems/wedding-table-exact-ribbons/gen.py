import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, fam, top = A[1], A[2], A[3], A[4]
# Args: seed n k families top [mode]. Modes: tight (only k guests are not family a),
# short (only k-1 are not family a, so the answer is -1), alt (two families take turns),
# blocks (each family sits together, so ribbons must nest), rich (a few very old guests
# of one family among young ones).
mode = A[5] if len(A) > 5 else "random"
ages = arr(n, 1, top)
names = "abcdefghij"[:fam]
if mode in ("tight", "short"):
    t = ["a"] * n
    for i in rng.sample(range(n), k if mode == "tight" else k - 1):
        t[i] = "b"
elif mode == "alt":
    t = ["ab"[i % 2] for i in range(n)]
elif mode == "blocks":
    t = [names[i * fam // n] for i in range(n)]
elif mode == "rich":
    t = [rng.choice(names[1:]) for _ in range(n)]
    ages = arr(n, 1, 10)
    for i in rng.sample(range(n), n // 6):
        t[i] = "a"
        ages[i] = rng.randint(top - 50, top)
else:
    t = [rng.choice(names) for _ in range(n)]
print(n, k)
print("".join(t))
print(*ages)
