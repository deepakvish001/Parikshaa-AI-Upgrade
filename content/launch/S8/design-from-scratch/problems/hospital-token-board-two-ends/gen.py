import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: q k mode (after the seed). mode "small"/"big" random operations with tokens up
# to 9 or 10^9; "fill" pushes then only totals; "overflow" pushes from both ends onto a
# full board; "wrap" left pushes and right pops; "drain" fill, empty past the end,
# refill; "huge" large tokens pile up and total is asked often.

q, k, mode = A[1], A[2], A[3]
print(q, k)
top = 9 if mode in ("small", "fill") else 10**9
for i in range(q):
    r = rng.random()
    x = rng.randint(1, top)
    if mode == "overflow":
        if i % 5 == 4:
            print(rng.choice(["popleft", "popright", "total"]) if r < 0.3 else "total")
        else:
            print("pushleft" if r < 0.5 else "pushright", x)
        continue
    if mode == "wrap":
        print("pushleft %d" % x if r < 0.55 else "popright" if r < 0.9 else "total")
        continue
    if mode == "drain":
        phase = i % (4 * k)
        if phase < k + 2:
            print("pushleft" if r < 0.5 else "pushright", x)
        elif phase < 3 * k:
            print("popleft" if r < 0.5 else "popright")
        else:
            print("total")
        continue
    if mode == "huge":
        x = rng.randint(9 * 10**8, 10**9)
        if i % 3 == 2:
            print("total")
        else:
            print("pushleft" if r < 0.5 else "pushright", x)
        continue
    if mode == "fill":
        if i < q // 2:
            print("pushright" if r < 0.5 else "pushleft", x)
        else:
            print("total")
    elif r < 0.3:
        print("pushleft", x)
    elif r < 0.6:
        print("pushright", x)
    elif r < 0.7:
        print("popleft")
    elif r < 0.8:
        print("popright")
    else:
        print("total")
