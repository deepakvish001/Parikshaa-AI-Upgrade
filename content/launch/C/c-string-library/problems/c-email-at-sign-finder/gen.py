import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
def word(a, b, al="abz19_-"):
    return "".join(rng.choice(al) for _ in range(rng.randint(a, b)))
def one():
    if kind == "junk":
        return word(1, 8, "a@.")
    if kind == "long":
        u = word(1, 20, "abc.")
        rest = 58 - len(u)
        d = word(1, rest - 3, "abc.")
        return (u + "@" + d + "." + word(1, rest - len(d), "ab"))[:60]
    if kind == "full":
        return word(30, 30, "abc.") + "@" + word(29, 29, "ab.")
    u = word(0 if rng.randint(1, 8) == 1 else 1, 4, "ab.1_")
    d = ".".join(word(0 if rng.randint(1, 8) == 1 else 1, 3) for _ in range(rng.randint(1, 3)))
    mid = "@" if rng.randint(1, 6) > 1 else rng.choice(["", "@@", "@a@"])
    return (u + mid + d) or "a"
print(t)
for _ in range(t):
    print(one())
