import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
def word(i):
    s = ""
    while True:
        s = "abcdefghij"[i % 10] + s
        i //= 10
        if i == 0:
            return s
if kind == "one":
    names = ["ravi"] * n
elif kind == "distinct":
    p = perm(n)
    names = ["zz" + word(x * 7 + 1) for x in p]
elif kind == "few":
    names = [rng.choice(["mo", "moh", "mohan", "a", "z"]) for _ in range(n)]
else:
    k = max(1, n // 3)
    names = ["w" + word(rng.randrange(k)) for _ in range(n)]
print(n)
for i in range(n):
    if kind == "down":
        scene = max(1, 1000 - i * 1000 // n)
    else:
        scene = rng.randint(1, 1000 if n > 20 else 6)
    pay = 10**9 if kind == "one" or kind == "rich" else rng.randint(0, 10**9 if n > 20 else 5)
    print(names[i], scene, pay)
