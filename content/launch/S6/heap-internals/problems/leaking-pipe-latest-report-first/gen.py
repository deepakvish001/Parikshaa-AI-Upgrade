import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


q, pipes, hi, mode = A[1], A[2], A[3], A[4]
print(q)
if mode == "half":
    ids = perm(q // 2)
    for i in range(q):
        if i < q // 2:
            print(ids[i], rng.randint(1, hi))
        else:
            print(0, 0)
elif mode == "lower":
    # every pipe is first reported high and then reported again, much lower
    ids = perm(pipes)
    for i in range(q):
        if i < pipes:
            print(ids[i], hi - rng.randint(0, 1000))
        elif i < 2 * pipes:
            print(ids[i - pipes], rng.randint(1, 1000))
        else:
            print(0, 0)
elif mode == "dup":
    # the same few pipes are reported again and again with the same severity
    for i in range(q):
        if i % 7 < 5:
            x = rng.randint(1, pipes)
            print(x, x % hi + 1)
        else:
            print(0, 0)
elif mode == "ties":
    # equal severities in falling pipe order, so the smaller number must win
    for i in range(q):
        if i % 3 < 2:
            print(q - i, hi)
        else:
            print(0, 0)
else:
    for i in range(q):
        if rng.random() < 0.65 and i < q - 1:
            print(rng.randint(1, pipes), rng.randint(1, hi))
        else:
            print(0, 0)
