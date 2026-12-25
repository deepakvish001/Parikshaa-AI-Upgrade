import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def word():
    return "".join(rng.choice("abc") for _ in range(rng.randint(1, 6 if kind == "long" else 2)))
def who():
    return rng.choice("NNA" if kind == "plain" else "AABBN")
print(word(), word())
print(q)
done = False
for i in range(q):
    r = rng.randint(0, 0 if kind == "single" else 1)
    pick = rng.randint(1, 10)
    must = i == q - 1 and not done
    limit = {"again": 3, "fresh": 9}.get(kind, 5)
    if not must and kind in ("rename", "mix", "long") and pick >= (7 if kind == "rename" else 10):
        print("rename", rng.choice("AB"), word())
        continue
    done = True
    if pick <= limit:
        k = 6 if kind == "long" else 1 if kind == "bare" else rng.randint(1, 4)
        args = [word()]
        if k >= 2:
            args.append("-" if rng.randint(1, 3) == 1 or kind == "dash" else rng.choice([0, 1, rng.randint(0, 999)]))
        args += [word() for _ in range(k - 2)]
        print("call", r, who(), k, *args)
    else:
        print("again", r, who())
