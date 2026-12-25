import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

cap, q, kind = A[1], A[2], A[3]
print(cap, q)
held = givers = takers = 0
closed = False
weights = {"mix": (45, 45, 4), "takers": (20, 65, 4), "givers": (70, 22, 4), "open": (50, 50, 0), "shut": (40, 40, 25)}[kind]
for step in range(q):
    cmd = rng.choices("PTC", weights)[0]
    if step == q - 2 and kind in ("takers", "givers"):
        cmd = "C"
    if cmd == "T" and givers >= 2:
        cmd = "C" if rng.random() < 0.15 else "P"
    if cmd == "P":
        print("P", rng.randint(1, 10**6 if step % 7 == 0 else 99))
        if closed:
            pass
        elif takers:
            takers -= 1
        elif held < cap:
            held += 1
        else:
            givers += 1
    elif cmd == "T":
        print("T")
        if held:
            if givers:
                givers -= 1
            else:
                held -= 1
        elif not closed:
            takers += 1
    else:
        print("C")
        closed = True
        givers = takers = 0
