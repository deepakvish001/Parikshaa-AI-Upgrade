import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
q = A[1]
print(q)
def word(low, high):
    return "".join(rng.choice("abzXY") for _ in range(rng.randint(low, high)))
def card():
    r = rng.random()
    if kind == "junior" or kind == "zeros":
        runs = str(rng.choice([0, 49, 50, 51, rng.randint(0, 60)]))
        if kind == "zeros":
            runs = "0" * rng.randint(1, 3) + runs
    else:
        runs = str(rng.choice([0, 50, 51, 999, 1000, rng.randint(0, 1200)]))
    good = word(1, 3) + ":" + runs
    if kind == "broken" and r < 0.8 or r < 0.2:
        return rng.choice([":" + runs, word(1, 3) + ":", word(1, 3) + runs, good + ":1", word(1, 2) + "1:" + runs, word(1, 2) + "::5", ":", word(1, 3) + ":" + runs + "a"])
    return good
for _ in range(q):
    r = rng.random()
    who = "junior" if kind == "junior" and rng.random() < 0.6 else rng.choice(["score", "notout", "junior"])
    if r < 0.5:
        print("card", who, card())
    elif r < 0.75:
        if kind == "long":
            m = rng.choice([166, 167, 200, rng.randint(1, 200)])
            balls = "".join(rng.choice("6660123") for _ in range(m))
        else:
            balls = "".join(rng.choice("0123456") for _ in range(rng.randint(1, 16)))
        print("balls", who, word(1, 10), balls)
    else:
        print("check", who, card())
