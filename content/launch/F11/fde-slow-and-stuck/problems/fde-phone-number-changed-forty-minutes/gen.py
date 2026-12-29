import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
values = {
    "bride": ["Asha", "Anita", "Zoya", "Renée", "Meena"], "groom": ["Ravi", "Rajan", "Imran", "Om", "Omkar"],
    "hall": ["Lotus Hall", "Lake View", "Raj Mahal"], "date": ["4 Dec", "9 Dec", "14 Dec"],
    "phone": ["9810012345", "9810012346", "9720055511"], "town": ["Kota", "Kochi", "Leh"],
}
names = ["monogram", "invitation", "envelope", "menu", "tags", "thanks", "banner", "seal"]
print(t)
for _ in range(t):
    words = {w: rng.choice(v) for w, v in values.items() if rng.random() < 0.8} or {"bride": "Asha"}
    size = n if n >= 20 else rng.randint(1, n)
    made, parts = [], {}
    for i in range(size):
        name = names[i] if i < len(names) else "extra " + str(i)
        pool = sorted(words)
        of = []
        for _ in range(rng.randint(1, 4 if kind == "wide" else 3)):
            of.append(rng.choice(made[-4:]) if made and rng.random() < (0.75 if kind == "deep" else 0.45) else rng.choice(pool))
        how = rng.choice(["initials", "line", "caps", "plate"] if kind != "same" else ["initials", "initials", "line"])
        parts[name] = {"kind": how, "of": of, "ink": rng.random() < 0.4}
        if kind == "twins" and made and rng.random() < 0.5:
            parts[name] = dict(parts[rng.choice(made)])
            if rng.random() < 0.4:
                parts[name]["of"] = parts[name]["of"][::-1]
        made.append(name)
    order = list(parts)
    rng.shuffle(order)
    start, changes = dict(words), []
    ink = rng.choice(["gold", "red", "green"])
    for _ in range(rng.randint(0, 12 if n >= 20 else 4)):
        change = {}
        if rng.random() < (0.5 if kind == "inks" else 0.2):
            change["ink"] = rng.choice(["gold", "red", "green"])
        if not change or rng.random() < 0.3:
            some = rng.sample(sorted(words), rng.randint(1, min(2, len(words))))
            change["words"] = {w: start[w] if rng.random() < 0.35 else rng.choice(values[w]) for w in some}
        changes.append(change)
    print(json.dumps({"parts": {name: parts[name] for name in order}, "words": start, "ink": ink, "changes": changes}))
