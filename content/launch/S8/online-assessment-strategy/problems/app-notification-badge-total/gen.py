import random
import sys

# Args: seed k q busy           random events
#       seed MODE               aimed shapes:
#   one      one app gets every notification, so the badge passes 65535
#   blink    one app with a large pile is muted and unmuted again and again
#   quiet    apps are opened while muted and unmuted afterwards
#   wide     every app once, then mute flips across all of them

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    q = 100000
    if A[1] == "one":
        k = 1
        events = [("P", 1)] * (q - 2) + [("M", 1), ("M", 1)]
    elif A[1] == "blink":
        k = 5
        a = rng.randint(1, k)
        events = [("P", a)] * 50000 + [("M", a)] * 50000
    elif A[1] == "quiet":
        k = 3
        events = []
        while len(events) < q:
            a = rng.randint(1, k)
            events += [("P", a)] * rng.randint(1, 4) + [("M", a), ("P", a), ("R", a)]
            events += [("P", a)] * rng.randint(0, 2) + [("M", a)]
        events = events[:q]
    else:
        k = 50000
        events = [("P", a) for a in rng.sample(range(1, k + 1), k)]
        events += [("M", rng.randint(1, k)) for _ in range(q - k)]
    print(k, len(events))
    for c, a in events:
        print(c, a)
    sys.exit()

k, q, busy = A[1], A[2], A[3]
print(k, q)
pool = [rng.randint(1, k) for _ in range(busy)]
for _ in range(q):
    print(rng.choice("PPPRMM"), rng.choice(pool))
