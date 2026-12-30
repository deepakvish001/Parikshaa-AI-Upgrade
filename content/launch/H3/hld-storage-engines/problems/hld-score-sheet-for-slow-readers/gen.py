import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, players, most, kind = A
names = ["ram", "dev", "sita", "om", "zoya", "arun", "leela", "irfan"]
names += [f"p{i}" for i in range(1, 60)]
names = names[:players]
out, live, score, fresh = [], [], {}, 0
while len(out) < n:
    r = rng.random()
    if r < (0.45 if kind == "busy" else 0.3):
        who = rng.sample(names, rng.randint(1, min(3, players)))
        for p in who:
            score[p] = min(1000, score.get(p, 0) + rng.choice([0, 1, 1, 2, 4, 6]))
        out.append("save " + " ".join(f"{p}={score[p]}" for p in who))
    elif r < 0.55 and len(live) < most:
        for _ in range(2 if kind == "twins" and len(live) + 2 <= most else 1):
            fresh += 1
            live.append(f"r{fresh}")
            out.append(f"open r{fresh}")
    elif r < 0.70 and live and (kind != "slow" or len(live) > 1):
        gone = rng.randrange(1 if kind == "slow" else 0, len(live))
        out.append(f"close {live.pop(gone)}")
        out.append(f"kept {rng.choice(names)}")
        if live:
            out.append(f"read {rng.choice(live)} {rng.choice(names)}")
    elif r < 0.85 and live:
        out.append(f"read {rng.choice(live)} {rng.choice(names)}")
    else:
        out.append(f"kept {rng.choice(names)}")
print(len(out))
print("\n".join(out))
