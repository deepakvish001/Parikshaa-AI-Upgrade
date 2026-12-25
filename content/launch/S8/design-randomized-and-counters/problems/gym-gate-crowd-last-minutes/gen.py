# Args (after the seed): q window top gap mode. mode: mix, half, edge (exactly window
# old), burst (many expire at once), idle (questions with no new group).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, window, top, gap, mode = A[1], A[2], A[3], A[4], A[5]
t = 1
if mode in ("edge", "burst", "idle"):
    calls = []
    if mode == "edge":
        # groups leave exactly when they become window seconds old
        while len(calls) + 4 <= q:
            calls += [f"E {t} {rng.randint(1, top)}", f"R {t + window - 1}", f"R {t + window}", f"E {t + window} {rng.randint(1, top)}"]
            t += window + rng.randint(0, gap)
    elif mode == "burst":
        # many groups grow old together before the next question
        while len(calls) + 101 <= q:
            calls += [f"E {t + i} {rng.randint(1, top)}" for i in range(100)]
            t += 99 + window - rng.randint(0, 50)
            calls.append(f"R {t}")
    else:
        # a long quiet time: the questions come with no new group to push old ones out
        while len(calls) + 5 <= q:
            calls += [f"E {t} {rng.randint(1, top)}", f"R {t}", f"R {t + window // 2}", f"R {t + window}", f"R {t + 3 * window}"]
            t += 3 * window + rng.randint(0, gap)
    print(window, len(calls))
    print("\n".join(calls))
    sys.exit()
print(window, q)
for i in range(q):
    t = min(10**9, t + rng.randint(0, gap))
    if mode == "mix":
        e = rng.random() < 0.6
    else:
        e = i < q // 2
    if i == q - 1:
        e = False
    if e:
        print("E", t, rng.randint(max(1, top // 2), top))
    else:
        print("R", t)
