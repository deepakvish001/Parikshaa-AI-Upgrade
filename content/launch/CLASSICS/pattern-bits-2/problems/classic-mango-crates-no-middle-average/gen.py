import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    cases = [rng.randint(1, 9) for _ in range(rng.randint(1, 4))]
elif kind == "many":
    cases = [rng.randint(1, 100) for _ in range(1000)]
elif kind == "one":
    cases = [rng.randint(30000, 100000)]
elif kind == "size":
    cases = [A[2]]
else:
    cases = [50000, 25000, 12500, 12499]
    rng.shuffle(cases)
print(len(cases))
print(*cases, sep="\n")
