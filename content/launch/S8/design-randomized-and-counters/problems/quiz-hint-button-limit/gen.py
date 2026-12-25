# Args (after the seed): q k window players gap [mode]. mode: mix (default), edge,
# spam (many refused taps), quiet (long pause), each (every player has own limit).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, k, window, players, gap = A[1], A[2], A[3], A[4], A[5]
mode = A[6] if len(A) > 6 else "mix"
if mode != "mix":
    calls = []
    t = 1
    if mode == "edge":
        # taps exactly window seconds, and one less, after the hints of one player
        while len(calls) + 3 * k + 1 <= q:
            who = rng.randint(1, players)
            calls += [(who, t)] * k + [(who, t + window - 1)] * k + [(who, t + window)] * (k + 1)
            t += 2 * window + rng.randint(0, gap)
    elif mode == "spam":
        # many refused taps, which must not push the next hint further away
        step = max(1, window // 4)
        while len(calls) < q:
            calls.append((rng.randint(1, players), t))
            t += rng.randint(0, step) if rng.random() < 0.2 else 0
    elif mode == "quiet":
        # after a long pause every old hint is gone at once
        while len(calls) + 3 * k <= q:
            who = rng.randint(1, players)
            calls += [(who, t + i) for i in range(k)]
            t += window + k
            calls += [(who, t)] * (2 * k)
            t += window + rng.randint(0, gap)
    else:
        # every player has a limit of his own, all tapping at the same seconds
        while len(calls) < q:
            calls += [(p, t) for p in range(10**5, 10**5 - players, -1)]
            t += rng.randint(0, gap)
        calls = calls[:q]
    print(k, window, len(calls))
    for who, at in calls:
        print(who, at)
    sys.exit()
print(k, window, q)
t = 1
for _ in range(q):
    t = min(10**9, t + rng.randint(0, gap))
    print(rng.randint(1, players), t)
