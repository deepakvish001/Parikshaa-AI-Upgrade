import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n u c k [mode]. Modes: cycle (UUC repeated), cards (only K), core (one UUC inside
# cards), swapped (CCU repeated), blocks (all U first, then all C).

n, u, c, k = A[1], A[2], A[3], A[4]
if len(A) > 5 and A[5] != "cycle":
    mode = A[5]
    print(n)
    if mode == "cards":
        print("K" * n)
    elif mode == "core":
        side = (n - 3) // 2
        print("K" * side + "UUC" + "K" * (n - 3 - side))
    elif mode == "swapped":
        print(("CCU" * n)[:n])
    else:
        print("U" * (n - n // 3) + "C" * (n // 3))
    sys.exit()

print(n)
if len(A) > 5:
    print(("UUC" * n)[:n])
else:
    print("".join(rng.choices("UCK", weights=[u, c, k], k=n)))
