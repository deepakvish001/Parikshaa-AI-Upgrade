import random
import sys

# Modes (Args: seed mode):
#   lone: one job with no rules is longer than every chain
#   late: many short waits are listed after the slow one for the same job
#   snake: one long chain with shuffled job numbers
#   diamonds: a chain of diamonds, the number of paths doubles each step
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if A[1] in ("lone", "late", "snake", "diamonds"):
    mode = A[1]
    n = 30000
    label = list(range(1, n + 1))
    rng.shuffle(label)
    d = [rng.randint(1, 9) for _ in range(n)]
    pairs = []
    if mode == "lone":
        pairs = [(label[i], label[i + 1]) for i in range(0, 200)]
        d[label[n - 1] - 1] = 10000
    elif mode == "late":
        slow = label[0]
        d[slow - 1] = 10000
        for i in range(1, n, 3):
            pairs.append((slow, label[i]))
            pairs.append((label[i + 1], label[i]))
    elif mode == "snake":
        pairs = [(label[i], label[i + 1]) for i in range(n - 1)]
        rng.shuffle(pairs)
    else:
        for i in range(0, n - 3, 3):
            a, b, c, e = label[i:i + 4]
            pairs += [(a, b), (a, c), (b, e), (c, e)]
    print(n, len(pairs))
    print(*d)
    for x, y in pairs:
        print(x, y)
    sys.exit()

n, kind, m = A[1], A[2], A[3]
label = list(range(1, n + 1))
rng.shuffle(label)
if kind == "back":
    label = list(range(n, 0, -1))
pairs = []
if kind in ("back", "chain"):
    pairs = [(i, i + 1) for i in range(n - 1)]
    if kind == "back":
        pairs.reverse()
else:
    for _ in range(m if n > 1 else 0):
        x, y = rng.sample(range(n), 2)
        pairs.append((min(x, y), max(x, y)))
print(n, len(pairs))
print(*[rng.randint(1, 10**4 if n > 50 else 9) for _ in range(n)])
for x, y in pairs:
    print(label[x], label[y])
