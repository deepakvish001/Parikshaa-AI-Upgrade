import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
odd = ["constructor", "__proto__", "toString", "valueOf"]
nums = ["1", "2", "7"] if kind != "many" else [str(rng.randint(0, 10**9)) for _ in range(q // 2 + 1)]
texts = ["1", "2", "7", "ravi"]
if kind in ("odd", "mix"):
    texts += odd
if kind == "many":
    texts = ["w%d" % i for i in range(q // 2 + 1)] + odd
print(q)
for _ in range(q):
    op = rng.choice(["add", "add", "add", "ask", "ask", "size"])
    if op == "size":
        print(op)
        continue
    t = "s" if kind == "odd" else rng.choice("ns")
    print(op, t, rng.choice(nums if t == "n" else texts))
