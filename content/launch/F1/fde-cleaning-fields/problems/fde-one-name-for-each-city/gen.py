import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
STATES = {
    "Maharashtra": ["MH", "Maharastra"], "Bihar": ["BR"], "Karnataka": ["KA", "K'taka"],
    "Jammu and Kashmir": ["J&K", "Jammu Kashmir"], "Uttar Pradesh": ["U.P.", "UP"], "Himachal Pradesh": ["HP"],
    "Chhattisgarh": ["CG", "Chattisgarh"], "Goa": ["GA"], "Andaman and Nicobar Islands": ["A & N"],
}
CITIES = [
    ("Aurangabad", "Maharashtra", ["A'bad"]), ("Aurangabad", "Bihar", []), ("Bengaluru", "Karnataka", ["Bangalore", "B'lore", "BLR"]),
    ("Bilaspur", "Chhattisgarh", []), ("Bilaspur", "Himachal Pradesh", ["Bilaspur HP"]), ("Pratapgarh", "Uttar Pradesh", ["Partapgarh"]),
    ("Prayagraj", "Uttar Pradesh", ["Allahabad", "A'bad"]), ("Srinagar", "Jammu and Kashmir", ["SXR"]), ("Hamirpur", "Uttar Pradesh", []),
    ("Hamirpur", "Himachal Pradesh", []), ("Panaji", "Goa", ["Panjim", "Goa"]), ("Pune", "Maharashtra", ["Poona"]), ("Mumbai", "Maharashtra", ["Bombay", "BOM"]),
    ("Port Blair", "Andaman and Nicobar Islands", ["Sri Vijaya Puram"]),
]


def dress(s):
    s = rng.choice([s, s.upper(), s.lower(), s])
    r = rng.random()
    if r < 0.15:
        s = " " + s + " "
    elif r < 0.25:
        s = s + "."
    elif r < 0.35:
        s = "-".join(s.split(" "))
    elif r < 0.45:
        s = s.replace(" and ", " & ").replace(" AND ", "&")
    elif r < 0.5:
        s = s[:2] + " " + s[2:]
    return s


print(t)
for _ in range(t):
    cities = [c for c in CITIES if rng.random() < 0.8] or [CITIES[0]]
    rng.shuffle(cities)
    used = {c[1] for c in cities}
    names = [s for s in STATES if s in used or rng.random() < 0.6]
    rng.shuffle(names)
    book = {"states": {s: STATES[s] for s in names}, "cities": [{"name": a, "state": b, "also": c} for a, b, c in cities]}
    rows = []
    for _ in range(rng.randint(0, n)):
        a, b, also = rng.choice(CITIES)
        if kind == "twins":
            a, b, also = rng.choice([c for c in CITIES if c[0] in ("Aurangabad", "Bilaspur", "Hamirpur") or "A'bad" in c[2]])
        city = rng.choice([a, a] + also)
        r = rng.random()
        if r < 0.45:
            state = rng.choice([b] + STATES[b])
        elif r < 0.75:
            state = rng.choice(["", " ", "-", "India", "M.P"])
        else:
            state = rng.choice(list(STATES))
        if rng.random() < (0.5 if kind == "parts" else 0.06):
            city = rng.choice(["pur", "Goa", "Auranga", "garh", "", "--", "Mum", "Bilaspur H", "aj", "Pune City"])
        rows.append({"city": dress(city), "state": dress(state)})
    print(json.dumps({"book": book, "rows": rows}))
