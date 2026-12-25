import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
alpha = list("abcXYZ 019.-!") 
special = list("&<>\"';#")
pools = {"mix": alpha + special, "plain": alpha, "special": special, "entity": ["&amp;", "&lt;", "&", "<", "a", ";"], "zero": alpha + special, "empty": alpha + special, "big": alpha + special}
pool = pools[kind]
def text(limit):
    if kind == "empty" and rng.random() < 0.5:
        return ""
    s = "".join(rng.choice(pool) for _ in range(rng.randint(0, limit)))
    return " ".join(s.split())
q = 1000 if kind == "big" else rng.randint(1, 8)
lim = 40 if kind == "big" else 10
print(q)
for _ in range(q):
    k = rng.randint(1, 5)
    if k == 1:
        v = [text(lim)]
    elif k == 2:
        price = 0 if kind == "zero" else rng.choice([0, rng.randint(-20, 500), 10**6, -10**6])
        v = [text(lim), text(lim), str(price)]
    elif k == 3:
        v = [text(8) for _ in range(rng.choice([0, 1, 2, 3, 4]))]
        if v == [""]:
            v = []
    elif k == 4:
        v = [text(lim), text(lim)]
    else:
        v = []
    print("|".join([str(k)] + v).strip())
