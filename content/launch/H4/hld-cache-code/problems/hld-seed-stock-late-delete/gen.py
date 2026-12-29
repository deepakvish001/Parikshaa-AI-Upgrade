import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, servers, life, seeds, kind = A[0], A[1], A[2], A[3], A[4], A[5]
names = [f"s{i + 1}" for i in range(seeds)]
version = dict.fromkeys(names, 1)
out = [f"stock 0 {name} {rng.randint(0, 9999)}" for name in names]
now, k = 0, 0
asked, letters = [], []
hold = {"mix": 0.3, "slow": 0.14, "lost": 0.3}[kind]
while len(out) < n:
    now += rng.choice([0, 0, 1, 1, 2]) if rng.random() < 0.93 else rng.choice([life, max(0, life - 1)])
    r = rng.random()
    if r < 0.14:
        name = rng.choice(names)
        version[name] += 1
        out.append(f"stock {now} {name} {rng.randint(0, 9999)}")
        for server in range(1, servers + 1):
            if kind != "lost" or rng.random() < 0.6:
                letters.append((server, name, version[name]))
    elif letters and r < 0.14 + hold:
        server, name, v = letters.pop(rng.randrange(len(letters)) if rng.random() < 0.7 else -1)
        out.append(f"message {now} {server} {name} {v}")
    elif asked and r < 0.14 + 2 * hold:
        out.append(f"answer {now} {asked.pop(rng.randrange(max(0, len(asked) - 6), len(asked)))}")
    else:
        k += 1
        out.append(f"read {now} c{k} {rng.randint(1, servers)} {rng.choice(names)}")
        asked.append(f"c{k}")
out = out[:n]
print(len(out) + 1)
print(servers, life)
print("\n".join(out))
