import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
q = A[1]
print(q)
pool = ["bat", "bowl", "fan", "coach", "guest", "new"]
if kind == "silent":
    pool = ["fan", "coach"]
if kind == "negative":
    pool = ["guest", "new", "fan", "coach"]
if kind == "strange":
    pool = ["new", "guest", "coach"]
talks = 0
for j in range(q):
    if j == q - 1 or (talks < 190 and rng.random() < (0.25 if q < 50 else 0.15)):
        talks += 1
        print("tally")
        continue
    k = rng.choice(pool)
    name = "".join(rng.choice("abcde") for _ in range(rng.randint(1, 2 if q < 50 else 6)))
    if k == "bat":
        print(k, name, rng.choice([0, 25, 50, rng.randint(0, 1000)]))
    elif k == "bowl":
        print(k, name, rng.randint(0, 3 if q < 50 else 10))
    elif k == "fan":
        print(k, name)
    else:
        if kind == "negative":
            x = rng.randint(-5, 0) if q < 50 else rng.randint(-1000, -1)
        else:
            x = rng.choice([-1000, 1000, 0, 25, rng.randint(-50, 50)])
        print(k, name, x)
