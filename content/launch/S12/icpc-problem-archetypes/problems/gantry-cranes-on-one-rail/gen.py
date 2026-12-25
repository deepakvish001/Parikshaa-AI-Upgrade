import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
if kind == "small":
    g = rng.randint(1, 3)
    length = (n - 1) * g + rng.randint(0, 12)
    q = rng.randint(3, 3 * n + 4)
elif kind == "tight":
    g = rng.randint(1, 4)
    length = (n - 1) * g + rng.randint(0, 2)
    q = 3 * n + 3
elif kind == "roomy":
    g = 1
    length = 60
    q = 2 * n + 6
elif kind == "huge":
    g = 1
    length = big
    q = 30000 if n > 100 else 3 * n + 4
else:
    g = max(1, 10**8 // n)
    length = big
    q = 30000
free = length - (n - 1) * g
if kind == "sweep":
    offsets = [free * i // n for i in range(n)]
else:
    offsets = sorted(rng.randint(0, free) for _ in range(n))
    if kind in ("huge", "tight") and rng.random() < 0.5:
        offsets = [0] * n
pos = [o + i * g for i, o in enumerate(offsets)]
commands = []
for k in range(q):
    crane = rng.randint(1, n)
    if kind == "sweep" or kind == "huge":
        turn = k % 4
        if turn == 0:
            commands.append((1, 1, big))
        elif turn == 1:
            commands.append((1, n, 0))
        else:
            commands.append((2, crane))
    elif rng.random() < 0.35:
        commands.append((2, crane))
    else:
        if kind in ("small", "tight", "roomy"):
            x = rng.choice([0, length, rng.randint(0, length + 4), rng.randint(0, length + 4)])
        else:
            x = rng.choice([0, big, rng.randint(0, big), pos[crane - 1]])
        commands.append((1, crane, x))
commands.append((2, rng.randint(1, n)))
commands = commands[-30000:]
print(n, len(commands), g, length)
print(*pos)
for c in commands:
    print(*c)
