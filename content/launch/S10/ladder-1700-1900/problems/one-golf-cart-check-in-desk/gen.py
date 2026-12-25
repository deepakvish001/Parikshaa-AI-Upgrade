import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
if kind == "small":
    people = [(rng.randint(1, 6), rng.randint(1, 9)) for _ in range(n)]
elif kind == "two":
    people = [(rng.choice([1, 9]), rng.choice([2, 8])) for _ in range(n)]
elif kind == "equal":
    x, y = rng.randint(1, 9), rng.randint(1, 9)
    people = [(x, y) for _ in range(n)]
elif kind == "big":
    people = [(rng.randint(1, 10**6), rng.randint(1, 10**6)) for _ in range(n)]
elif kind == "max":
    people = [(10**6, 10**6 - rng.randint(0, 3)) for _ in range(n)]
elif kind == "heavy":
    # one long desk job with a middling walk: it, not the longest walk, should ride
    people = [(rng.randint(1, 3), rng.randint(10**5, 9 * 10**5)) for _ in range(n - 1)]
    people.append((10**6, 5 * 10**5))
    rng.shuffle(people)
else:
    people = [(rng.randint(1, 1000), rng.randint(1, 10**6)) for _ in range(n)]
print(n)
for x, y in people:
    print(x, y)
