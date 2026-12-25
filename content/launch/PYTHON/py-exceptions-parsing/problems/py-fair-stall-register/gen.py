import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
stalls = [f"S{i}" for i in range(1, (3 if kind in ("dup", "tiny") else n) + 1)]
def num():
    return rng.choice(["1", "2", "7", "20", "0", "-1", "+5", "ten", "", "2.5", " 4 ", "  "])
for i in range(n):
    s = rng.choice(stalls)
    pick = rng.randint(1, 12)
    if kind == "good":
        print(f"T{i},Ravi,{rng.randint(0, 50)},{rng.randint(1, 50)}")
    elif kind == "big":
        print(f"T{i},Ravi,{10 ** 12},{10 ** 12 + i}")
    elif kind == "dup":
        print(f"{rng.choice(['', ' '])}{s}{rng.choice(['', ' '])},Ravi,{rng.choice(['3', '4', 'x'])},{rng.choice(['2', '5', '0'])}")
    elif kind == "blank" and pick <= 6 and i < n - 1:
        print(rng.choice(["", "   "]))
    elif pick == 1 and i < n - 1:
        print("")
    elif pick == 2:
        print(",".join([s, "Ravi", "3"][:rng.randint(1, 3)]))
    elif pick == 3:
        print(f"{s},Ravi,3,4,{rng.choice(['', '5'])}")
    else:
        owner = rng.choice(["Ravi", "Meena", "Sunil", "Ravi", "Meena", "", " "])
        name = rng.choice([s, s, s, s, "", " " + s])
        items = num() if rng.randint(1, 2) == 1 else str(rng.randint(0, 9))
        price = num() if rng.randint(1, 2) == 1 else str(rng.randint(1, 9))
        print(f"{name},{owner},{items},{price}")
