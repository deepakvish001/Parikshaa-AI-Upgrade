import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, total, k, keep, pace, people, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out, now, recent = [], 0, []
jumps = {"rush": [0, 0, 0, 0, 1], "mix": [0, 0, 1, 1, 2], "slow": [0, 1, 2, keep, keep - 1]}[kind]
due = []
while len(out) < n:
    now += rng.choice(jumps)
    if due and rng.random() < 0.15:
        now = max(now, due.pop(0))
    x = rng.random()
    if x < 0.12:
        out.append(f"free {now}")
    elif x < 0.62 or not recent:
        buyer = rng.choice(recent[-8:]) if recent and rng.random() < 0.3 else rng.randrange(people)
        if kind == "rush" and rng.random() < 0.5:
            buyer -= buyer % k
        out.append(f"hold {now} {buyer}")
        recent.append(buyer)
        due = [t for t in due if t > now][-5:] + [now + keep]
    else:
        buyer = rng.choice(recent[-10:]) if rng.random() < 0.9 else rng.randrange(people)
        out.append(f"{'pay' if x < 0.8 else 'cancel'} {now} {buyer}")
        if x >= 0.8 and rng.random() < 0.5:
            out.append(f"hold {now} {buyer}")
print(len(out) + 1)
print(total, k, keep, pace)
print("\n".join(out))
