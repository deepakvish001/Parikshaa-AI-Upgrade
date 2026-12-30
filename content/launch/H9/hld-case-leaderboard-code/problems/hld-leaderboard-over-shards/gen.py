import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, shards, players, high, kind = A[0], A[1], A[2], A[3], A[4], A[5]
cuts = [0] + sorted(rng.sample(range(1, high + 1), shards - 1))
if kind == "gaps":
    cuts = [0] + [high * 2 + i for i in range(shards - 2)] + [high * 3] if shards > 2 else cuts
names = [f"{rng.choice('abkmprst')}{i}" for i in range(players)]
score, out = {}, []


def near_a_cut():
    return max(0, rng.choice(cuts) + rng.choice([-2, -1, 0, 0, 1]))


while len(out) < n:
    r = rng.random()
    p = rng.choice(names)
    if r < 0.5 or len(score) < min(3, players):
        how = rng.random()
        if how < 0.35:
            s = near_a_cut()
        elif how < 0.55 and score:
            s = rng.choice(list(score.values()))
        elif how < 0.8 and p in score:
            s = max(0, score[p] + rng.choice([-1, 1]) * rng.randint(0, max(1, high // 4)))
        else:
            s = rng.randint(0, high)
        s = min(s, 10**9)
        score[p] = s
        out.append(f"set {p} {s}")
    elif r < 0.68:
        out.append(f"rank {p}")
    elif r < 0.78:
        out.append(f"top {rng.choice([1, 2, 3, 5, 10, 50])}")
    elif r < 0.95:
        out.append(f"around {p} {rng.choice([1, 1, 2, 3, 5, 50])}")
    else:
        out.append("sizes")
print(len(out) + 1)
print(*cuts)
print("\n".join(out))
