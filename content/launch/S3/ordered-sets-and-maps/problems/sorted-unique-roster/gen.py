# Args: seed q mode. Prints one test: q operations "add name", "drop name" or "show".
# Names are 1..10 lowercase letters. The generator keeps the roster itself, so it never lets the
# shows print more than 50000 names in total, and the last operation is a show if none came before.
# Modes:
#   random   - a mix of adds, drops and shows over a pool of about q / 4 names
#   missing  - half of the drops name someone who is not on the roster (remove() crashes)
#   readd    - many adds of a name that is already there
#   prefix   - names from the letters a and b, 1 to 4 long, so many names are prefixes of others
#   bigshow  - adds of different names, then a few shows of a large roster
#   manyshow - a small roster and a show after almost every change
#   empty    - adds and drops that keep emptying the roster, with shows in between
#   long     - names of exactly 10 letters and drops of the longest form (the biggest input)
import random
import string
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
BUDGET = 50000


def word(lo, hi, letters=string.ascii_lowercase):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


def pool(k, lo, hi, letters=string.ascii_lowercase):
    s = set()
    limit = sum(len(letters) ** L for L in range(lo, hi + 1))
    k = min(k, limit)
    while len(s) < k:
        s.add(word(lo, hi, letters))
    return sorted(s)


if mode == "prefix":
    names = pool(30, 1, 4, "ab")
elif mode == "long":
    names = pool(max(2, q // 3), 10, 10)
elif mode in ("manyshow", "empty"):
    names = pool(6, 2, 6)
elif mode == "bigshow":
    names = pool(q, 3, 10)
else:
    names = pool(max(2, q // 4), 1, 10)
taken = set(names)
outsiders = [x for x in pool(min(len(names), 2000) + 40, 1, 10) if x not in taken] or ["zz"]

weights = {"random": (5, 3, 2), "missing": (4, 4, 2), "readd": (6, 2, 2), "prefix": (5, 3, 2),
           "bigshow": (97, 1, 2), "manyshow": (3, 2, 5), "empty": (3, 4, 3), "long": (5, 4, 1)}[mode]
members = []
where = {}


def join(x):
    if x not in where:
        where[x] = len(members)
        members.append(x)


def leave(x):
    if x in where:
        i = where.pop(x)
        last = members.pop()
        if i < len(members):
            members[i] = last
            where[last] = i


printed = 0
ops = []
shows = 0
for k in range(q):
    last = k == q - 1
    kind = rng.choices(["add", "drop", "show"], weights)[0]
    if mode == "bigshow" and k >= q - 3:
        kind = "show"
    if last and shows == 0:
        kind = "show"
    if kind == "show" and printed + len(members) > BUDGET:
        kind = "drop" if members else "add"
    if kind == "show":
        ops.append("show")
        printed += len(members)
        shows += 1
    elif kind == "add":
        if mode == "readd" and members and rng.random() < 0.5:
            x = rng.choice(members)
        else:
            x = rng.choice(names)
        join(x)
        ops.append("add " + x)
    else:
        if members and (mode not in ("missing", "long") or rng.random() < 0.5) and rng.random() < 0.85:
            x = rng.choice(members)
        else:
            x = rng.choice(outsiders) if mode != "long" else rng.choice(names)
        leave(x)
        ops.append("drop " + x)
print(q)
print("\n".join(ops))
