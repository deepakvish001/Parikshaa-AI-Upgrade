import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, k, mode = A[1], A[2], A[3]
print(q, k)
top = 9 if mode in ("small", "fill") else 10**9
for i in range(q):
    r = rng.random()
    x = rng.randint(1, top)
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
