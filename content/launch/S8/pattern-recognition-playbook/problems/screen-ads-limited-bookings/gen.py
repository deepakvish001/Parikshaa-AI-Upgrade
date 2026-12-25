import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n k g top longest pay [mode]. longest 0: all requests overlap. Modes: chain (next starts
# exactly at end + g), early (one minute too soon), ends (few distinct end minutes), trap (a big ad
# over two smaller ones), apart (all fit, only k limits).

n, k, g, top, longest, pay = A[1], A[2], A[3], A[4], A[5], A[6]
if len(A) > 7:
    mode = A[7]
    print(n, k, g)
    step = top // n
    for i in range(n):
        if mode in ("chain", "early"):
            length = step - g
            l = i * (step - (mode == "early"))
            print(l, l + length, rng.randint(pay - pay // 10, pay))
        elif mode == "ends":
            r = step * n // 100 * rng.randint(1, 100)
            print(max(0, r - rng.randint(1, longest)), r, rng.randint(1, pay))
        elif mode == "trap":
            base = (i // 3) * 3 * step
            if i % 3 == 0:
                print(base, base + 2 * step, pay - rng.randint(0, pay // 100))
            else:
                l = base + (i % 3 - 1) * step
                print(l, l + step - g, pay * 6 // 10 + rng.randint(0, pay // 100))
        else:
            print(i * step, i * step + rng.randint(1, step - g), rng.randint(pay - pay // 10, pay))
    sys.exit()

print(n, k, g)
for _ in range(n):
    if longest == 0:
        l = rng.randint(0, 100)
        r = rng.randint(top - 100, top)
    else:
        l = rng.randint(0, top - 1)
        r = min(top, l + rng.randint(1, longest))
    print(l, r, rng.randint(1, pay))
