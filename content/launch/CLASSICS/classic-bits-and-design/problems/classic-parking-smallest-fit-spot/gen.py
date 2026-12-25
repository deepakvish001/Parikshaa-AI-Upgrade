import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "one":
    spots = [2] * n
elif kind == "desc":
    spots = sorted((rng.randint(1, 3) for _ in range(n)), reverse=True)
elif kind in ("full", "churn"):
    spots = [3] * n
else:
    spots = [rng.randint(1, 3) for _ in range(n)]
print(*spots)
inside, gone, nxt = [], [], 1
for k in range(q):
    if kind in ("full", "churn"):
        fill = n if n < q // 2 else q // 2
        if k < fill:
            v = k + 1
            inside.append(v)
            print(1, v, 1)
        elif kind == "full":
            print(1, fill + 1 + (k % 1000), 1)
        else:
            if (k - fill) % 2 == 0:
                last = inside.pop()
                gone.append(last)
                print(2, last)
            else:
                v = gone.pop()
                inside.append(v)
                print(1, v, 1)
        continue
    r = rng.random()
    if r < 0.55 or (not inside and r < 0.85):
        if gone and rng.random() < 0.3:
            v = gone.pop(rng.randrange(len(gone)))
        else:
            v = nxt
            nxt += 1
        inside.append(v)
        print(1, v, rng.choice([1, 1, 2, 3]))
    elif r < 0.85 and inside:
        v = inside.pop(rng.randrange(len(inside)))
        gone.append(v)
        print(2, v)
    else:
        v = rng.choice(gone) if gone else nxt
        if v in inside:
            v = nxt
        print(2, v)
