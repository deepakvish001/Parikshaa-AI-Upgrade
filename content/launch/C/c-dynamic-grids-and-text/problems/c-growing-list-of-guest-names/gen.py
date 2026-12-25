import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def word():
    if kind == "few":
        return rng.choice(["asha", "ravi", "asha", "ash"])
    if kind == "long":
        return "".join(rng.choice("ab") for _ in range(rng.choice([59, 60])))
    return "".join(rng.choice("abc") for _ in range(rng.randint(1, 4)))
print(q)
size = 0
pool = []
for i in range(q):
    r = rng.random()
    if kind == "grow" and i < q * 9 // 10:
        r = 0.0
    if kind == "empty":
        r = rng.choice([0.0, 0.6, 0.6, 0.8, 0.95])
    if r < 0.5:
        w = word()
        pool.append(w)
        size += 1
        print("add", w)
    elif r < 0.75:
        w = rng.choice(pool) if pool and rng.random() < 0.8 else word()
        if w in pool:
            pool.remove(w)
            size -= 1
        print("remove", w)
    elif r < 0.9:
        print("show", rng.randint(1, max(1, min(3000, size + 1))))
    else:
        print("count")
