import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
words = ["guest", "warden", "a", "b", "cook", "mess"]
nums = ["0", "1", "2", "7", "10", "99", "100", "999999"]
zeros = ["00", "007", "01", "010"]
pool = {"num": nums, "word": words, "zero": zeros + nums[:4]}.get(kind, words + nums + zeros)
if kind == "big":
    pool = [str(rng.randint(0, 999999)) for _ in range(600)] + ["".join(rng.choice("abcde") for _ in range(4)) for _ in range(300)]
print(q)
for _ in range(q):
    k = rng.choice(pool)
    if rng.random() < (0.45 if kind == "del" else 0.2):
        print("del", k)
    else:
        print("add", k, rng.randint(0, 9))
