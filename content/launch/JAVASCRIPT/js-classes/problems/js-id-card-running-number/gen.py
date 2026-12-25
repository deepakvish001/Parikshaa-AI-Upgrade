import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
words = ["ravi", "meena", "asha", "kabir", "tara", "om", "zoya"]
print(q)
made = 0
for t in range(q):
    pool = ["make", "cancel", "find", "count"]
    if kind == "churn":
        pool = ["make", "cancel", "cancel", "count"]
    if kind == "many":
        pool = ["make"] * 6 + ["find", "count"]
    if kind == "ask":
        pool = ["make", "find", "find", "cancel"]
    c = rng.choice(pool)
    if c == "cancel" and made == 0:
        c = "make"
    if c == "make":
        print(c, rng.choice(words))
        made += 1
    elif c == "cancel":
        print(c, 501 + rng.randrange(made))
    elif c == "find":
        print(c, rng.choice([rng.randint(499, 503 + made), 501 + rng.randrange(max(made, 1))]))
    else:
        print(c)
