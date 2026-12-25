# Args (after the seed): q ids mode. mode: mix, grow, front (player at place 0),
# tail (last player leaves), drain (pool emptied and filled).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, ids, mode = A[1], A[2], A[3]
if mode == "front":
    # the player at place 0 leaves or joins again
    calls = []
    first = 1
    calls += [f"J {i}" for i in range(1, 6)]
    row = list(range(1, 6))
    while len(calls) + 5 <= q:
        a = row[0]
        calls += [f"J {a}", f"L {a}", "P 0", f"J {a}", f"P {rng.randint(0, 10**9)}"]
        last = row.pop()
        row[0] = last
        row.append(a)
    print(len(calls))
    print("\n".join(calls))
    sys.exit()
if mode == "tail":
    # the player who leaves is the last one in the row, then he comes back
    calls = [f"J {10**6 - i}" for i in range(20)]
    last = 10**6 - 19
    while len(calls) + 6 <= q:
        calls += [f"L {last}", f"L {last}", f"P {rng.randint(0, 10**9)}", "P 19", f"J {last}", "P 19"]
    print(len(calls))
    print("\n".join(calls))
    sys.exit()
if mode == "drain":
    # the pool is emptied and filled again, with picks at every size
    calls = []
    while len(calls) + 40 <= q:
        group = rng.sample(range(1, ids + 1), 6)
        calls.append(f"P {rng.randint(0, 10**9)}")
        calls += [f"J {g}" for g in group]
        rng.shuffle(group)
        for g in group:
            calls += [f"L {g}", f"P {rng.randint(0, 10**9)}", "P 0"]
    print(len(calls))
    print("\n".join(calls))
    sys.exit()
print(q)
for i in range(q):
    if mode == "grow":
        if i < q // 2:
            print("J", i + 1)
        elif i % 10 == 0:
            print("P", rng.randint(0, 10**9))
        else:
            print("L", rng.randint(500000, 10**6))
    else:
        c = rng.random()
        if c < 0.45:
            print("J", rng.randint(1, ids))
        elif c < 0.7:
            print("L", rng.randint(1, ids))
        else:
            print("P", rng.randint(0, 10**9))
