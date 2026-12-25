# Args (after the seed): q fans mode. mode: mix, fill, owner (one fan with very many
# tickets), recent (newest ticket moved), drain (row emptied again and again).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, fans, mode = A[1], A[2], A[3]
if mode == "owner":
    # many single-ticket fans first, then one fan with very many tickets at the end of the row
    singles = q // 4
    calls = [f"B {i + 2}" for i in range(singles)]
    calls += ["B 1"] * (q // 2)
    calls += [f"F {i + 2}" if i % 50 else f"D {rng.randint(0, 10**9)}" for i in range(singles)]
    print(len(calls))
    print("\n".join(calls))
    sys.exit()
if mode == "recent":
    # a fan's newest ticket is moved to a low place, then he buys or refunds again
    calls = []
    while len(calls) + 12 <= q:
        calls += ["B 2", "B 3", "B 1", "B 4", "B 1", "F 2", "F 1", f"D {rng.randint(0, 10**9)}", "D 0", "F 1", f"D {rng.randint(0, 10**9)}", f"F {rng.randint(1, 4)}"]
    print(len(calls))
    print("\n".join(calls))
    sys.exit()
if mode == "drain":
    # the row is emptied again and again, also by refunds of fans with nothing
    calls = []
    while len(calls) + 12 <= q:
        a, b = rng.sample(range(1, fans + 1), 2)
        calls += [f"D {rng.randint(0, 10**9)}", f"F {a}", f"B {a}", f"B {b}", f"B {a}", f"F {a}", "D 1", f"F {a}", f"F {a}", f"D {rng.randint(0, 10**9)}", f"F {b}", "D 0"]
    print(len(calls))
    print("\n".join(calls))
    sys.exit()
print(q)
for i in range(q):
    if mode == "fill":
        if i < q // 2:
            print("B", rng.randint(1, fans))
        elif i % 8 == 0:
            print("D", rng.randint(0, 10**9))
        else:
            print("F", rng.randint(1, fans))
    else:
        c = rng.random()
        if c < 0.45:
            print("B", rng.randint(1, fans))
        elif c < 0.7:
            print("F", rng.randint(1, fans))
        else:
            print("D", rng.randint(0, 10**9))
