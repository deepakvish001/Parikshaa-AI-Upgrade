import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
subjects = ["art", "english", "hindi", "maths", "music", "science"]
pool = ["asha", "bilal", "chetan", "divya", "esha", "farid", "gauri", "harsh", "isha", "jatin"]
print(t)
for _ in range(t):
    s = size if kind in ("big", "blankrow") else rng.randint(1, size)
    k = 6 if kind == "big" else rng.randint(1, 6)
    subs = rng.sample(subjects, k)
    if kind == "onesub":
        k, subs = 1, subs[:1]
    print(s, k)
    print(*subs)
    names = [rng.choice(pool) + str(i) for i in range(s)]
    rng.shuffle(names)
    p = {"full": 0, "empty": 100, "blankrow": 8, "half": 50}.get(kind, 20)
    for name in names:
        print(name, *["-" if rng.randint(1, 100) <= p else rng.choice([0, 100, rng.randint(0, 100)]) for _ in range(k)])
