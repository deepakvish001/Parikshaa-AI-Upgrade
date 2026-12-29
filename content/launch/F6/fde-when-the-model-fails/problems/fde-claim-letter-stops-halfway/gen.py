import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
W = ["one silver tea strainer", "two cotton kurtas", "a sitar tuner", "a pair of running shoes", "my reading glasses", "an umbrella", "a book on bees", "ten wedding cards", "a small pressure cooker", "a coat for Leh"]
print(t)
for _ in range(t):
    k = rng.randint(1, n)
    text = "Dear Sir or Madam, "
    while len(text) < k * rng.choice([8, 20, 40]):
        text += rng.choice(W) + rng.choice([", ", ". ", "! ", " and ", "? "])
    text = text[:3000]
    if rng.random() < 0.2:
        text = "ha ha " * (len(text) // 12 + 2)
    if rng.random() < 0.15:
        text = text.replace(".", ",").replace("!", ",").replace("?", ",")
    cuts = sorted(rng.randint(0, len(text)) for _ in range(k - 1))
    if kind == "twins":
        same = [i for i in range(1, len(text)) if text[i] == text[i - 1] or text[i] == " " or text[i - 1] == " "]
        cuts = sorted(rng.choice(same) for _ in range(k - 1))
    ends = [0] + cuts + [len(text)]
    pieces = []
    for a, b in zip(ends, ends[1:]):
        b = min(b, a + 340)
        back = rng.choice([0, 0, 3, 6, 7, 8, 9, 20, 45]) if kind != "twins" else rng.choice([0, 0, 0, 1, 12])
        pieces.append([text[max(0, a - back):b], "length"])
    x = rng.random()
    if x < 0.55:
        pieces[-1][1] = "end"
    elif x < 0.7:
        pieces.append(["", "end"])
    elif x < 0.8:
        pieces.append([pieces[-1][0][-12:], "end"])
    size = sum(len(p[0]) // 4 + 1 for p in pieces)
    room = rng.randint(1, size + 2) if kind == "tight" or rng.random() < 0.2 else min(4000, size + rng.randint(0, 200))
    print(json.dumps({"per_call": rng.choice([90, 100, 200]) if rng.random() < 0.8 else rng.randint(1, 30), "room": room, "pieces": pieces[:30]}))
