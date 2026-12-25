import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print_lines = []
taken = set()
used = 0
limit = max(1, n // 2) if kind == "lower" else n
for i in range(q):
    if kind == "full" and i < n:
        s = i + 1
    else:
        s = rng.randint(1, limit)
    if s in taken:
        print_lines.append("l %d" % s)
        taken.remove(s)
    else:
        f = 0 if kind == "pass" else rng.choice([0, rng.randint(1, 500), rng.randint(1, 500)])
        print_lines.append("b %d %d" % (s, f))
        taken.add(s)
print(n, len(print_lines))
for row in print_lines:
    print(row)
