import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
people = ["mira", "kabir", "lata", "zoya"] + (["s1", "s2", "s3", "s4"] if big else [])
own = ["dawn", "dusk", "noon", "tide"] + (["o%d" % i for i in range(8)] if big else [])
comps = ["best", "road", "calm"]
songs = ["rain", "moon", "boat", "kite", "lamp", "leaf"] + (["t%d" % i for i in range(40)] if big else [])
rows = [f"artist {p}" for p in people[:3]] + [f"album {t} {people[i]}" for i, t in enumerate(own[:3])]
rows += ["comp best", "comp road"]
cut = 0.05 if big else 0.09 if kind == "cuts" else 0.06
while len(rows) < q - 4:
    x = rng.random()
    p, o, c, s = rng.choice(people), rng.choice(own), rng.choice(comps), rng.choice(songs)
    any_title = rng.choice(own + comps)
    if x < 0.03:
        rows.append(f"use {rng.randint(1, 2)}")
    elif x < 0.09:
        rows.append(f"artist {p}")
    elif x < 0.17:
        rows.append(f"album {o} {p}")
    elif x < 0.21:
        rows.append(f"comp {c}")
    elif x < 0.38:
        rows.append(f"track {s} {any_title if rng.random() < 0.1 else o}")
    elif x < 0.5:
        rows.append(f"guest {s} {p}")
    elif x < 0.65:
        rows.append(f"include {s} {any_title if rng.random() < 0.1 else c}")
    elif x < 0.65 + cut / 2:
        rows.append(f"delartist {p}")
    elif x < 0.65 + cut:
        rows.append(f"delalbum {any_title}")
    else:
        rows.append(rng.choice([f"tracks {any_title}", f"tracks {c}", f"artists {s}", f"albums {p}", "all", f"has {c}"]))
rows += ["all", "tracks best", "has road", "albums mira"]
print(q)
print("\n".join(rows))
