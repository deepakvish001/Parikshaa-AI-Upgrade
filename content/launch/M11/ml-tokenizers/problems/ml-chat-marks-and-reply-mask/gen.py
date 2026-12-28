import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, letters, kind = A[0], A[1], A[2], A[3], A[4]
marks = ["<|start|>", "<|end|>", "<|system|>", "<|user|>", "<|assistant|>", "<|end|", "|>"]


def text(m):
    if kind == "ascii":
        return [rng.randint(97, 122) for _ in range(m)]
    out = []
    while len(out) < m:
        r = rng.random()
        if r < (0.4 if kind == "marks" else 0.08):
            out += [ord(c) for c in rng.choice(marks)]
        elif r < 0.6:
            out.append(rng.randint(2309, 2361))
        elif r < 0.7:
            out.append(rng.randint(128512, 128580))
        elif r < 0.8:
            out.append(rng.choice([10, 32, 233, 8377]))
        else:
            out.append(rng.randint(97, 122))
    return out[:m]


print(t)
for _ in range(t):
    n = k if kind == "ascii" or t == 1 else rng.randint(1, k)
    turns = []
    if rng.random() < 0.6:
        turns.append(("S", text(rng.randint(0, letters))))
    who = "U" if rng.random() < 0.8 else "A"
    while len(turns) < n:
        turns.append((who, text(rng.randint(0, letters))))
        if rng.random() < 0.88:
            who = "A" if who == "U" else "U"
    sizes = [len("".join(map(chr, x)).encode()) + 3 for _, x in turns]
    tail = 0 if turns[-1][0] == "A" else 2
    cut = rng.randint(0, len(turns) - 1)
    head = sizes[0] if turns[0][0] == "S" and cut > 0 else 0
    limit = head + sum(sizes[cut:]) + tail + rng.choice([0, 0, 0, -1, -2, 1, 5])
    print(len(turns), min(100000, max(1, limit)))
    for r, x in turns:
        print(r, len(x), *x)
