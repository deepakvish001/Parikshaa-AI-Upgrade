import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
farmers = ["ramu", "geeta", "salim"]
out, past = [], []
def crash():
    side = rng.choice(["centre", "office"])
    return f"crash {side} {rng.choice(['before', 'after'])} {rng.choice([1, 1, 1, 2, 3])}"
fates = {"mix": "x112rl", "lossy": "xxrr1l", "echo": "22lr1"}[kind]
while len(out) < n - 6:
    r = rng.random()
    if r < 0.42:
        if past and rng.random() < 0.2:
            out.append(rng.choice(past))
        else:
            if rng.random() < 0.3:
                out.append(f"crash centre {rng.choice(['before', 'after'])} 1")
            name = f"s{len(past) * 7 % 1009}"
            past.append(f"milk {name} {rng.choice(farmers)} {rng.randint(1, 20)}")
            out.append(past[-1])
    elif r < 0.55:
        out.append(crash())
    elif r < 0.85:
        if rng.random() < 0.4:
            out.append(crash())
        out.append("round " + "".join(rng.choice(fates) for _ in range(rng.randint(1, 6))))
    else:
        out.append("show " + rng.choice(farmers))
out = out[:n - 6] + ["round 1", "round 1", "round 1"] + ["show " + f for f in farmers]
print(len(out))
print("\n".join(out))
