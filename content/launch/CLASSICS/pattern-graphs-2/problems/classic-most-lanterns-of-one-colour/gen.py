import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, letters, kind = A[1], A[2], A[3], A[4]
colours = "abcdefghijklmnopqrstuvwxyz"
line = list(range(1, n + 1))
if kind != "upward":
    rng.shuffle(line)
s = [colours[rng.randrange(letters)] for _ in range(n)]
lanes = []


def forward(i, j):
    lanes.append((line[i], line[j]))


def scatter(count):
    for _ in range(count if n > 1 else 0):
        i, j = sorted(rng.sample(range(n), 2))
        forward(i, j)


if kind in ("dag", "upward"):
    scatter(m)
elif kind in ("path", "backpath"):
    for i in range(n - 1):
        forward(i, i + 1)
    if kind == "backpath":
        lanes.reverse()
elif kind == "loop":
    scatter(m - 1)
    if lanes:
        u, v = rng.choice(lanes)
        lanes.append((v, u))
    else:
        lanes.append((line[0], line[0]))
elif kind == "tail":
    # a long line whose last two stalls go round each other
    for i in range(n - 1):
        forward(i, i + 1)
    if n > 1:
        forward(n - 1, n - 2)
elif kind == "bigloop":
    for i in range(n):
        forward(i, (i + 1) % n)
elif kind == "apart":
    # a path, and a loop on a stall of its own
    for i in range(n - 2):
        forward(i, i + 1)
    lanes.append((line[n - 1], line[n - 1]))
elif kind == "diamonds":
    joint = 0
    while joint + 3 < n:
        for side in (joint + 1, joint + 2):
            forward(joint, side)
            forward(side, joint + 3)
        joint += 3
elif kind == "late":
    # one long line: mostly b early, then enough a's to win, with one colour a stall at the start
    for i in range(n - 1):
        forward(i, i + 1)
    for i in range(n):
        s[line[i] - 1] = "b" if i < 2 * n // 5 else "a"
lanes = lanes[:60000]
if kind != "backpath":
    rng.shuffle(lanes)
print(n, len(lanes))
print("".join(s))
for u, v in lanes:
    print(u, v)
