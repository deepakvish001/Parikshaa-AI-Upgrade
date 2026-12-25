import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
good = lambda: rng.choice(["", "", "-", "+"]) + str(rng.choice([0, rng.randint(1, 9), rng.randint(10, 100000), 999999999]))
junk = lambda: rng.choice(["ten", "12.5", "", "4a", "a4", "--3", "+", "-", "1,000", "1_000", "_5", "5_", "0x10", "007", "3-", "Rs50", "1e3"])
rows = []
for _ in range(n):
    if kind == "good":
        rows.append(good())
    elif kind == "junk":
        rows.append(junk())
    elif kind == "zero":
        rows.append(rng.choice(["0", "0", "-0", "+0", "x"]))
    else:
        rows.append(good() if rng.random() < 0.6 else junk())
if rows[-1] == "":
    rows[-1] = "end"
print(n)
print("\n".join(rows))
