"""Args: seed mode [...].

large q pages steps : random calls.
anti q  : a short trail and huge step counts (slow for a loop over steps).
long q  : a very long trail walked from end to end (slow for a walk screen by screen).
same q  : after going back, the screen already shown is visited again.
ahead q : after going back, the screen just ahead is visited, so the rest is forgotten.
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "long":
    q = A[2]
    print(q, 1)
    for i in range(q):
        if i < q // 2:
            print("V", i + 2)
        else:
            print("BF"[i % 2], 10**9)
elif mode in ("same", "ahead"):
    q = A[2]
    home = 1
    trail, at, lines, new = [home], 0, [], 1
    def visit(page):
        global at
        lines.append("V %d" % page)
        if page != trail[at]:
            del trail[at + 1:]
            trail.append(page)
            at += 1
    while len(lines) < q:
        for _ in range(rng.randint(2, 5)):
            new += 1
            visit(new)
        k = rng.randint(1, 3)
        lines.append("B %d" % k)
        at = max(0, at - k)
        if mode == "same":
            visit(trail[at])
        else:
            visit(trail[at + 1])
        k = rng.randint(1, 3)
        lines.append("F %d" % k)
        at = min(len(trail) - 1, at + k)
    print(q, home)
    print("\n".join(lines[:q]))
elif mode == "anti":
    q = A[2]
    print(q, 1)
    for i in range(q):
        if i < 5:
            print("V", i + 2)
        else:
            print(rng.choice("BF"), 10**9)
else:
    q, pages, steps = A[2], A[3], A[4]
    print(q, rng.randint(1, pages))
    for i in range(q):
        r = rng.random()
        if r < 0.45:
            print("V", rng.randint(1, pages))
        else:
            print("B" if r < 0.75 else "F", rng.randint(1, steps))
