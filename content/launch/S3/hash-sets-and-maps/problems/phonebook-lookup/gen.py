# Args: seed n q mode. Prints one test: n entries "name number", then q names to look up.
# Names are 1..10 lowercase letters; numbers are 10 digits starting with 6, 7, 8 or 9.
# Modes:
#   random   - about n / 2 different names, so many names get a newer number; most queries exist
#   update   - only a few names, each saved many times with new numbers (keeping the first entry fails)
#   missing  - every query is a name that was never saved (printing m[name] gives empty lines)
#   allfound - every name is saved exactly 1 time and every query exists
#   long     - names of exactly 10 letters (the biggest input)
#   tiny     - names of 1 or 2 letters from a small alphabet, so names collide a lot
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def name(lo=1, hi=10, letters=string.ascii_lowercase):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


def number():
    return str(rng.randint(6, 9)) + "".join(rng.choice(string.digits) for _ in range(9))


def pool(k, lo=1, hi=10, letters=string.ascii_lowercase):
    s = set()
    while len(s) < k:
        s.add(name(lo, hi, letters))
    return sorted(s)


if mode == "tiny":
    names = pool(min(12, n), 1, 2, "abc")
elif mode == "long":
    names = pool(max(1, n // 2), 10, 10)
elif mode == "update":
    names = pool(min(5, n), 3, 8)
elif mode == "allfound":
    names = pool(n, 4, 10)
else:
    names = pool(max(1, n // 2), 1, 10)
if mode == "allfound":
    saved = names[:]
    rng.shuffle(saved)
else:
    saved = [rng.choice(names) for _ in range(n)]
entries = [(s, number()) for s in saved]
used = set(saved)
if mode == "missing":
    extra = [x for x in pool(min(q, 3000) + len(used), 1, 10) if x not in used]
    queries = [rng.choice(extra) for _ in range(q)]
elif mode == "allfound":
    queries = [rng.choice(saved) for _ in range(q)]
else:
    if mode == "tiny":
        unseen = [a + b for a in "abcd" for b in [""] + list("abcd") if a + b not in used]
    else:
        unseen = [x for x in pool(len(names) + 20, 1, 10) if x not in used]
    queries = [rng.choice(saved) if (rng.random() < 0.7 or not unseen) else rng.choice(unseen) for _ in range(q)]
print(n, q)
print("\n".join(f"{a} {b}" for a, b in entries))
print("\n".join(queries))
