import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(lo, hi, abc):
    return "".join(rng.choice(abc) for _ in range(rng.randint(lo, hi)))
if kind == "tiny":
    names = [word(1, 2, "ab") for _ in range(n)]
elif kind == "small":
    names = [word(1, 3, "abc") for _ in range(n)]
elif kind == "names":
    pool = ["ravi", "raj", "rahul", "ram", "meena", "meenakshi", "om", "omkar", "sam", "samir", "z"]
    names = [rng.choice(pool) for _ in range(n)]
elif kind == "same":
    names = [word(3, 3, "abcdefgh")] * n
elif kind == "chain":
    names = ["a" * i for i in range(1, n + 1)]
    if rng.random() < 0.5:
        rng.shuffle(names)
elif kind == "chaindown":
    names = ["a" * i for i in range(n, 0, -1)]
elif kind == "shared":
    names = ["aaaaaaaaaaaaaaaaaaaa" + word(1, 6, "abcdefghij") for _ in range(n)]
elif kind == "distinct":
    abc = "abcdefghijklmnopqrstuvwxyz"
    names = ["q" + abc[i // 17576 % 26] + abc[i // 676 % 26] + abc[i // 26 % 26] + abc[i % 26] for i in range(n)]
    names = [s[:3] for s in names] if n <= 26 else [s[::-1] for s in names]
    rng.shuffle(names)
elif kind == "long":
    base = word(1, 1, "xy") * (300000 // n - 2)
    names = [base + word(1, 2, "xy") for _ in range(n)]
else:
    names = [word(1, 3, "abcdefghijklmnopqrstuvwxyz") for _ in range(n)]
assert sum(map(len, names)) <= 300000
print(n)
for s in names:
    print(s)
