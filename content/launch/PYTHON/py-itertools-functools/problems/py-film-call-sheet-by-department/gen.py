import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import string
n, kind = A[1], A[2]
def word():
    return "".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, 10)))
depts = ["art", "cam", "light", "sound", "set", "a", "aa"]
names = ["ravi", "meena", "om", "zoya", "a", "ab"]
print(n)
for i in range(n):
    if kind == "one":
        d, m = "cam", rng.choice(names)
    elif kind == "distinct":
        d, m = word(), word()
    elif kind == "same":
        d, m = rng.choice(depts[:3]), "om"
    elif kind == "long":
        d, m = "d" * 9 + rng.choice("ab"), word()
    else:
        d, m = rng.choice(depts), rng.choice(names)
    print(d, m)
