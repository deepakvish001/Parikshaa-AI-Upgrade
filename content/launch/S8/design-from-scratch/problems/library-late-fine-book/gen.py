import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: q pool mode (after the seed). mode "small"/"big" random operations on a pool of
# codes; "fill" many different codes, then reads; "signs" every code beside its
# negative; "zero" most fines are 0; "churn" a few codes removed and added again and
# again; "stride" codes that are multiples of 65536.

q, pool, mode = A[1], A[2], A[3]
codes = []
for _ in range(pool):
    c = rng.randint(1, 30) if mode == "small" else rng.randint(1, 10**9)
    codes.append(c if rng.random() < 0.5 else -c)
print(q)
for i in range(q):
    r = rng.random()
    if mode == "signs":
        c = (i // 6 + 1) * 1013
        step = i % 6
        if step < 2:
            print("put", c if step == 0 else -c, rng.randint(1, 10**9))
        elif step == 4:
            print("remove", -c)
        else:
            print("get", c if step != 3 else -c)
        continue
    if mode == "zero":
        c = rng.choice(codes)
        if r < 0.4:
            print("put", c, 0 if rng.random() < 0.8 else rng.randint(1, 9))
        elif r < 0.85:
            print("get", c)
        else:
            print("remove", c)
        continue
    if mode == "churn":
        c = codes[rng.randrange(len(codes))]
        if r < 0.4:
            print("put", c, i)
        elif r < 0.7:
            print("remove", c)
        else:
            print("get", c)
        continue
    if mode == "stride":
        half = q // 2
        if i < half:
            print("put", (i - half // 2) * 65536, i)
        else:
            print("get", (rng.randrange(half) - half // 2) * 65536)
        continue
    if mode == "fill":
        if i < q * 6 // 10:
            print("put", i * 7919 - 200000000, rng.randint(0, 10**9))
        else:
            print("get", rng.randrange(q * 6 // 10) * 7919 - 200000000)
        continue
    c = rng.choice(codes)
    if r < 0.45:
        print("put", c, rng.randint(0, 3) if mode == "small" else rng.randint(0, 10**9))
    elif r < 0.75:
        print("get", c)
    else:
        print("remove", c)
