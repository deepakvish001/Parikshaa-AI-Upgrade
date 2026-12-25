import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, s, kind = A[1], A[2], A[3]
idle = list(range(1, s + 1))
rng.shuffle(idle)
hold = []
head = 0
out = []


def take():
    i = rng.randrange(len(idle))
    idle[i], idle[-1] = idle[-1], idle[i]
    x = idle.pop()
    hold.append(x)
    out.append(f"1 {x}")


def give(i):
    global head
    hold[i], hold[-1] = hold[-1], hold[i]
    x = hold.pop()
    idle.append(x)
    out.append(f"2 {x}")


order = []
while len(out) < q:
    held = len(hold)
    if kind == "allhold":
        if idle:
            take()
        else:
            give(rng.randrange(len(hold)))
    elif kind == "lifo":
        if idle and (held == 0 or rng.random() < 0.52):
            take()
        else:
            give(len(hold) - 1)
    elif kind == "fifo":
        if idle and (held == 0 or rng.random() < 0.5):
            take()
            order.append(int(out[-1].split()[1]))
        else:
            x = order[head]
            head += 1
            give(hold.index(x))
    elif kind == "waves":
        size = max(1, min(s, q // 6))
        up = (len(out) // size) % 2 == 0
        if idle and (held == 0 or (up and rng.random() < 0.85) or (not up and rng.random() < 0.15)):
            take()
        else:
            give(rng.randrange(len(hold)))
    elif kind == "churn":
        if idle and (held == 0 or (held < 3 and rng.random() < 0.55)):
            take()
        else:
            give(rng.randrange(len(hold)))
    else:
        if idle and (held == 0 or rng.random() < 0.5):
            take()
        else:
            give(rng.randrange(len(hold)))
print(len(out))
print("\n".join(out))
