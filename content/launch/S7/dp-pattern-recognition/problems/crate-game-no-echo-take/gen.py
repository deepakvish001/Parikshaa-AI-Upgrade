# Args: seed, sizes..., [mode]. Modes for anti tests: zero, choice, banned, onekept, small
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 4:
    # build the whole table once, then pick a boat size where a near-miss idea fails
    mode = A[4]
    if mode == "small":
        sizes = [1, 2, 3]
    else:
        sizes = sorted(rng.sample(range(1, A[3] + 1), A[2]))
    while True:
        wins = [[]]
        plain = [False]
        one = [[]]
        for r in range(1, A[1] + 1):
            w, o = [], []
            for x in sizes:
                if x > r:
                    break
                after = wins[r - x]
                if len(w) < 2 and (not after or after == [x]):
                    w.append(x)
                after = one[r - x]
                if not o and (not after or after == [x]):
                    o.append(x)
            wins.append(w)
            one.append(o)
            plain.append(any(x <= r and not plain[r - x] for x in sizes))
        for n in range(A[1], A[1] - 2000, -1):
            first = wins[n][0] if wins[n] else 0
            if mode == "zero":
                ok = first == 0 and plain[n]
            elif mode in ("choice", "small"):
                ok = len(wins[n]) == 2
            elif mode == "banned":
                ok = (first != 0) != plain[n]
            else:
                ok = first != (one[n][0] if one[n] else 0)
            if ok:
                print(n, len(sizes))
                print(*sizes)
                sys.exit()
        if mode == "small":
            n = A[1]
            print(n, len(sizes))
            print(*sizes)
            sys.exit()
        sizes = sorted(rng.sample(range(1, A[3] + 1), A[2]))

top, most, big = A[1], A[2], A[3]
m = rng.randint(1, most)
sizes = sorted(rng.sample(range(1, big + 1), m))
n = rng.randint(1, top)
if A[0] >= 40:
    n = top
if A[0] >= 50:
    sizes = list(range(91, 101))
print(n, len(sizes))
print(*sizes)
