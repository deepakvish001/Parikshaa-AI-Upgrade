import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n g span length [mode]
# mode "exact":  one chain where every next match starts exactly g after the last end.
# mode "walk":   like exact, but every next match starts g - 1 after the last end.
# mode "short":  groups of two matches that fit, plus a much shorter one across both.
# mode "nest":   a few very long early matches lie over many short ones.
n, g, span, length = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else "random"
games = []
if mode in ("exact", "walk"):
    at = 0
    for _ in range(n):
        e = at + rng.randint(1, length)
        games.append((at, e))
        at = e + g - (1 if mode == "walk" else 0)
elif mode == "short":
    at = 0
    while len(games) + 3 <= n:
        first = at + length
        second = first + g
        games += [(at, first), (second, second + length), (first - 1, second + 1)]
        at = second + length + g
    while len(games) < n:
        games.append((at, at + length))
        at += length + g
elif mode == "nest":
    games = [(i, span - i) for i in range(10)]
    for _ in range(n - len(games)):
        s = rng.randint(20, span - length - 20)
        games.append((s, s + rng.randint(1, length)))
else:
    for _ in range(n):
        s = rng.randint(0, span)
        games.append((s, min(10**9, s + rng.randint(1, length))))
if mode != "random":
    rng.shuffle(games)
print(n, g)
for s, e in games:
    print(s, e)
