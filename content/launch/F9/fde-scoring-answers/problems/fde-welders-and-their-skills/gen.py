import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
ALIAS = {"mig": "mig welding", "gmaw": "mig welding", "tig": "tig welding", "arc": "arc welding", "smaw": "arc welding", "cnc": "cnc machines", "gas": "gas cutting", "gas cutting": "oxy cutting", "drawing": "reading drawings"}
SKILLS = ["MIG", "GMAW", "mig welding", "TIG", "Tig Welding", "Arc", "SMAW", "arc welding", "CNC", "cnc machines", "Gas", "gas cutting", "Oxy Cutting", "Grinding", "Drawing", "reading drawings", "Pipe fitting", "Crane signals", "Soudure à l'arc"]


def dirty(s):
    r = rng.random()
    s = s.upper() if r < 0.2 else s.lower() if r < 0.4 else s
    return " " + s + "  " if rng.random() < 0.15 else s


print(t)
for _ in range(t):
    names = rng.sample(sorted(ALIAS), rng.randint(0 if kind != "spell" else 6, len(ALIAS)))
    aliases = {k: ALIAS[k] for k in names}
    resumes = []
    for _ in range(n if kind == "full" else rng.randint(0, n)):
        size = 20 if kind == "full" else rng.choice([0, 1, 1, 2, 5, 8]) if kind == "uneven" else rng.randint(0, 5)
        key = [dirty(rng.choice(SKILLS)) for _ in range(rng.randint(size // 2, size))]
        read = [dirty(s) for s in key if rng.random() < (0.9 if len(key) < 2 else 0.6)]
        if kind == "spell" and read:
            read += [dirty(rng.choice(read).strip()) for _ in range(rng.randint(0, 3))]
        while rng.random() < 0.4 and len(read) < 20:
            read.append(dirty(rng.choice(SKILLS)))
        if kind == "silent" and rng.random() < 0.85:
            read = [] if rng.random() < 0.7 else read
            key = [] if rng.random() < 0.6 else key
        rng.shuffle(read)
        resumes.append({"key": key, "read": read[:20]})
    print(json.dumps({"aliases": aliases, "resumes": resumes}).replace("  ", " \\u0020"))
