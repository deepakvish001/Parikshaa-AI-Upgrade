import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha Traders", "City Pharma", "Nila Supplies", "Gupta & Sons", "Śrī Stores", "Metro Wholesale", "Green Cross Depot", "Patel Agency"]


def dress(w):
    return rng.choice([w, w.upper(), w.capitalize()])


def dot(x, places):
    text = "%0*d" % (places + 1, x)
    a, b = text[:-places], text[-places:]
    if rng.random() < 0.7:
        b = b.rstrip("0")
    return a + ("." + b if b else "")


def pack(g):
    gap = rng.choice(["", " ", " ", "  "])
    if g >= 100 and (g % 500 == 0 or rng.random() < 0.6):
        return dot(g, 3) + gap + dress(rng.choice(["kg", "kgs"]))
    return str(g) + gap + dress(rng.choice(["g", "gm", "gms", "gram", "grams"]))


def price(p):
    if rng.random() < 0.3:
        return str(p) + rng.choice(["", " "]) + dress("paise")
    return rng.choice(["₹", "₹ ", "Rs ", "Rs", "RS ", "rs "]) + dot(p, 2)


print(t)
for _ in range(t):
    rate = rng.choice([900, 5000, 12400, 26000, 1115])
    quotes = []
    for i in range(rng.randint(1, n)):
        if kind == "close":
            g = rng.randint(200, 3000)
            p = max(1, rate * g // 1000 + rng.choice([0, 0, 1]))
        elif kind == "equal":
            g = rng.choice([250, 500, 1000, 1500, 2000, 5000, 200])
            p = max(1, rate * g // 1000 + rng.choice([0, 0, 0, 1, 300]))
        elif kind == "big":
            g = rng.randint(10 ** 5, 10 ** 6)
            p = rng.randint(10 ** 7, 10 ** 8)
        elif kind == "paise":
            g = rng.choice([50, 100, 125])
            p = rng.randint(101, 999)
        else:
            g = rng.choice([50, 100, 250, 333, 500, 750, 1000, 1250, 2000, 5000, rng.randint(1, 4000)])
            p = max(1, rate * g * rng.randint(80, 130) // 100000)
        name = NAMES[i % len(NAMES)] + ("" if i < len(NAMES) else " " + str(i // len(NAMES) + 1))
        quotes.append({"supplier": name, "pack": pack(g), "price": price(p)})
    rng.shuffle(quotes)
    print(json.dumps({"quotes": quotes}, ensure_ascii=False))
