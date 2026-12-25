import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
def shot():
    if kind == "onedate":
        return (5, 5, 2026, rng.randint(1, 3), rng.choice(["a", "ab", "b", "ba"]))
    if kind == "years":
        return (rng.randint(1, 3), rng.randint(1, 3), rng.randint(2000, 2002), 1, rng.choice("ab"))
    if kind == "small":
        return (rng.randint(1, 2), rng.randint(1, 2), rng.randint(2025, 2026), rng.randint(1, 2), rng.choice("abc"))
    return (rng.randint(1, 28), rng.randint(1, 12), rng.randint(2000, 2100), rng.randint(1, 500),
            "".join(rng.choice(letters) for _ in range(rng.randint(1, 8))))
print(q)
seen = []
for i in range(q):
    r = rng.randint(1, 100)
    if kind == "grow":
        print("add", *shot())
        continue
    if r <= 55 or not seen:
        s = rng.choice(seen) if seen and r <= 8 else shot()
        seen.append(s)
        print("add", *s)
    elif r <= 80:
        print("cancel", *(rng.choice(seen) if r <= 75 else shot()))
    else:
        print("first")
