# Args: seed n mmax [mode]. Prints one test: n students with distinct names and marks in 0..mmax.
# mode: random (default), few (only 3 different marks: many ties), same (everyone has the same marks),
#       desc (already sorted, highest first: nobody moves), asc (lowest first: almost everybody moves),
#       twins (pairs of students with equal marks next to each other, in random order),
#       topatend (highest first, but the last student has mmax: everybody moves, only one of them up).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n, mmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

names = set()
out_names = []
while len(out_names) < n:
    length = rng.randint(3, 8) if n > 2000 else rng.randint(1, 10)
    s = "".join(rng.choice(string.ascii_lowercase) for _ in range(length))
    if s not in names:
        names.add(s)
        out_names.append(s)

if mode == "few":
    pool = rng.sample(range(mmax + 1), min(3, mmax + 1))
    marks = [rng.choice(pool) for _ in range(n)]
elif mode == "same":
    v = rng.randint(0, mmax)
    marks = [v] * n
elif mode == "twins":
    marks = []
    while len(marks) < n:
        v = rng.randint(0, mmax)
        marks += [v, v]
    marks = marks[:n]
elif mode == "topatend":
    marks = sorted((rng.randint(0, mmax - 1) for _ in range(n - 1)), reverse=True) + [mmax]
else:
    marks = [rng.randint(0, mmax) for _ in range(n)]
    if mode == "desc":
        marks.sort(reverse=True)
    elif mode == "asc":
        marks.sort()

print(n)
print("\n".join(f"{a} {b}" for a, b in zip(out_names, marks)))
