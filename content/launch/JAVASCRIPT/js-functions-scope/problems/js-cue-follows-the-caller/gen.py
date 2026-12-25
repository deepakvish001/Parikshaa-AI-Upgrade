import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
letters = "abcde"
def word():
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, 8 if kind == "long" else 3)))
def words():
    k = 0 if kind == "empty" else 5 if kind == "long" else rng.randint(0, 3)
    return [k] + [word() for _ in range(k)]
def who():
    if kind == "plain":
        return rng.choice("NNA")
    return rng.choice("AABBN")
print(word(), word())
print(q)
made = 0
for i in range(q):
    r = rng.randint(1, 10)
    if i == q - 1:
        if made == 0:
            print("make", who(), 0)
            made = 1
            # the only line becomes a run when there is room
            continue
    if made == 0 and i == q - 2:
        print("make", who(), *words())
        made += 1
    elif i == q - 1:
        print("run", rng.randint(1, made), who(), *words())
    elif made == 0 or r <= (1 if kind == "reuse" else 3):
        if kind == "reuse" and made >= 2:
            print("run", rng.randint(1, made), who(), *words())
        else:
            print("make", who(), *words())
            made += 1
    elif kind == "rename" and r <= 6 or r == 4:
        print("rename", rng.choice("AB"), word())
    else:
        print("run", rng.randint(1, made), who(), *words())
