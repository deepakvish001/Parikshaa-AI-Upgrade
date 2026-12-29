import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["hostel-rules.pdf", "Hostel Rules 2026.pdf", "Exam Rules (new).pdf", "Circular #14.pdf", "75% attendance.pdf", "छात्रावास नियम.pdf",
         "Fees & fines_v2.pdf", "Ordinance~11.pdf", "Mess+Canteen.pdf", "What if I am late?.pdf"]
print(t)
for _ in range(t):
    p = rng.randint(1, n) if kind != "big" else n
    if kind != "big" and rng.random() < 0.08:
        p = 0
    pages, at = [], 0
    for i in range(p):
        pages.append(at)
        at += 0 if rng.random() < (0.45 if kind == "scan" else 0.15) else rng.choice([1, 2, 7, 40, 900, 2500, 9000])
    last = max(at, pages[-1] + 1) if pages else 500
    r = rng.random()
    if pages and r < 0.45:
        start = rng.choice(pages)
    elif pages and r < 0.65:
        start = max(0, rng.choice(pages) - 1)
    elif pages and r < 0.75:
        start = last - 1
    else:
        start = rng.randrange(last)
    front = 0 if p == 0 else rng.choice([0, min(p, rng.randint(1, 6)), min(p, rng.randint(1, 12)), rng.randint(0, p)])
    book = {"folder": "https://rules.sarvodaya.example/" + rng.choice(["", "2026/", "hostel/"]), "file": rng.choice(NAMES), "front": front, "pages": pages}
    print(json.dumps({"book": book, "start": start}))
