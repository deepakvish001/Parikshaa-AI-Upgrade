import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kmax, hi, kind = A
print(t)
for _ in range(t):
    k = rng.randint(0, kmax)
    if kind == "big":
        k = kmax
    row = [k]
    mode = rng.choice(["mix", "full", "none", "onebad", "onegood", "exact"])
    if kind != "mix" and kind != "big":
        mode = kind
    odd = rng.randrange(k) if k else 0
    for i in range(k):
        need = rng.randint(1, hi)
        good = rng.randint(need, hi)
        bad = rng.randint(0, need - 1)
        have = {"full": good, "none": bad, "exact": need, "onebad": bad if i == odd else good, "onegood": good if i == odd else bad}.get(mode, rng.randint(0, hi))
        row += [need, have]
    print(*row)
