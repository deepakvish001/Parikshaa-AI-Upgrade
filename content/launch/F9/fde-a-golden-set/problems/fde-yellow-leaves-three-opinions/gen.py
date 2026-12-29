import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, most, kind = A[1], A[2], A[3], A[4]
people = ["Asha", "Bilal", "Chitra", "Dev", "Esha", "Farid", "Gauri", "Harsh", "Zoë"]
crops = ["paddy", "cotton", "onion", "chilli", "gram"]
labels = ["water", "manure", "pest", "disease"]
print(t)
for c in range(t):
    experts = {crop: rng.choice(people) for crop in crops if rng.random() < (0.3 if kind == "alone" else 0.7)}
    senior = rng.choice(people)
    qs = []
    for i in range(n if kind == "full" else rng.randint(1, n)):
        k = rng.randint(0, most)
        if kind == "even":
            k = rng.choice([2, 4, 4, 6])
        who = rng.sample(people, k)
        if kind == "alone" and k > 1:
            keep = rng.randint(0, k - 1)
            say = [rng.choice(labels) if j == keep or rng.random() < 0.1 else "unsure" for j in range(k)]
        elif kind == "even":
            x, y, z = rng.sample(labels, 3)
            rest = [y] * (k // 2) if rng.random() < 0.5 else [rng.choice([y, z]) for _ in range(k // 2)]
            say = [x] * (k // 2) + rest
            if rng.random() < 0.3:
                say[rng.randrange(k)] = "unsure"
            rng.shuffle(say)
        else:
            few = rng.sample(labels, rng.randint(1, 4))
            say = [rng.choice(few + ["unsure"]) for _ in range(k)]
        qs.append({"q": "Q" + str(i + 1), "crop": rng.choice(crops), "votes": [{"who": w, "label": s} for w, s in zip(who, say)]})
    print(json.dumps({"experts": experts, "senior": senior, "questions": qs}, ensure_ascii=False))
