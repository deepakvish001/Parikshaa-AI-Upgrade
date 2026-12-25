import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
target = rng.randint(-1000, 1000) if kind != "ties" else rng.randint(-3, 3)
print(target, q)


def num(hi):
    if kind in ("ties", "small"):
        return rng.randint(-3, 3)
    if kind == "positive":
        return rng.randint(1, hi)
    if kind == "negative":
        return rng.randint(-hi, -1)
    if kind == "extreme":
        return rng.choice([-hi, hi, 0, rng.randint(-hi, hi)])
    return rng.randint(-hi, hi)


ops = {"copy": [1, 6, 6], "platform": [5], "train": [4]}.get(kind, [1, 2, 3, 4, 5, 6])
for _ in range(q):
    op = rng.choice(ops)
    if op in (1, 6):
        print(op, num(10**9))
    elif op == 2:
        print(op, num(10**18))
    elif op == 3:
        length = rng.randint(1, 2 if kind in ("ties", "small") else 12)
        print(op, "".join(rng.choice("abc" if kind in ("ties", "small") else "abcdefghij") for _ in range(length)))
    elif op == 4:
        print(op, rng.randint(1, 10**6), num(1000))
    else:
        print(op, target + rng.randint(-3, 3) if kind in ("ties", "small", "platform") and abs(target) < 990 else num(1000))
