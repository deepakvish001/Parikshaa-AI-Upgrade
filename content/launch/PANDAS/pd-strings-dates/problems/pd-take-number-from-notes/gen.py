import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = hi if kind == "full" else rng.randint(0, hi)
    p = {"none": 0, "all": 100}.get(kind, 70)
    top = 9 if kind == "small" else 30 if kind == "mid" else 9999
    names = []
    for _ in range(n):
        head = rng.choice(["", "cam2_", "s14_", "T9_", "K3", "tk8_", "clip", "TK_"])
        tail = rng.choice(["", "_good", "_v2", "_NG", "x99"])
        if rng.randint(1, 100) <= p:
            body = "TK" + str(rng.randint(0, top)).zfill(rng.choice([1, 1, 2, 3]))
        else:
            body = rng.choice(["retake", "tk7", "TKx4", "T12", "K5", "wide"])
        names.append(head + body + tail)
    print(n, *names)
