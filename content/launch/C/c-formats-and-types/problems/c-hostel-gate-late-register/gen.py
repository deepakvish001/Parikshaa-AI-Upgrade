import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

count, kind = A[1], A[2]
top = 1000000 if kind.startswith("big") else 90
rows = []
for _ in range(count):
    rows.append("%d %d" % (rng.randint(1, 9999), top if kind.startswith("big") else rng.choice([0, rng.randint(1, top)])))
word = rng.choice(["end", "stop", "x", "#", "late", "n", "#12", "a1"])
tail = ["%d %d" % (rng.randint(1, 99), rng.randint(1, 99)) for _ in range(rng.randint(0, 3))]
if kind.endswith("junk"):
    rows += [word] + tail
elif kind.endswith("half"):
    rows += [str(rng.randint(1, 9999))]
elif kind.endswith("cut"):
    rows += ["%d %s" % (rng.randint(1, 9999), word)] + tail
elif kind.endswith("lone") and rows:
    at = rng.randrange(len(rows))
    rows[at] = rows[at].split()[0]
    rows.append(word)
if not rows:
    rows = [word]
print("\n".join(rows))
