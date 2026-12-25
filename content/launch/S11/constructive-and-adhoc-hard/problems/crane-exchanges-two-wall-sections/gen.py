import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind = A[1]
cases = []


def shaken(n, moves):
    p = list(range(1, n + 1))
    for _ in range(moves):
        a, b, c, d = sorted(rng.sample(range(n + 1), 4))
        p[a:d] = p[c:d] + p[b:c] + p[a:b]
    return p


if kind == "tiny":
    for _ in range(A[2]):
        cases.append(perm(rng.randint(1, 7)))
elif kind == "tiny_shaken":
    for _ in range(A[2]):
        n = rng.randint(3, 7)
        cases.append(shaken(n, rng.randint(0, 3)))
elif kind == "tiny_reversed":
    for n in range(1, 8):
        cases.append(list(range(n, 0, -1)))
        cases.append(list(range(2, n + 1)) + [1])
elif kind == "many":
    total = 0
    while len(cases) < 1000:
        n = rng.randint(1, 30)
        if total + n > 5000:
            break
        total += n
        cases.append(perm(n))
elif kind == "random":
    cases.append(perm(A[2]))
elif kind == "reversed":
    cases.append(list(range(A[2], 0, -1)))
elif kind == "swapped_pairs":
    n = A[2]
    cases.append([i + 1 if i % 2 else i - 1 for i in range(1, n + 1)])
elif kind == "shaken":
    cases.append(shaken(A[2], A[3]))
elif kind == "weave":
    n = A[2]
    cases.append(list(range(2, n + 1, 2)) + list(range(1, n + 1, 2)))
elif kind == "halves":
    n = A[2]
    cases.append(list(range(n // 2 + 1, n + 1)) + list(range(1, n // 2 + 1)))
print(len(cases))
for p in cases:
    print(len(p))
    print(*p)
