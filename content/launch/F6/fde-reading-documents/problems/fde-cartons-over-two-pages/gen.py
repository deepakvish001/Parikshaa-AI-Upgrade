import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GOODS = ["Taps, chrome", "Brass valve", "Hose 2 m", "Total station tripod", "तांबे की कड़ाही", "Lamp shade", "Total", "Carton tape", "Washers"]
REST = ["and brass, half inch", "with screws", "total", "(spare)", "do not stack", "नीला", "carton of 12"]
print(t)


def case_of(x):
    return rng.choice([x, x.upper(), x.title()])


for _ in range(t):
    pages, so_far, first, carton = [], 0, True, rng.randint(1, 30)
    for p in range(rng.randint(0, n)):
        page = []
        if rng.random() < 0.7:
            page.append([case_of("carton"), "Goods", "Pieces"])
        if p and rng.random() < 0.5:
            page.append(["", case_of("brought forward"), str(so_far + (rng.choice([1, -1, 10]) if so_far and rng.random() < 0.15 else 0))])
        for _ in range(rng.randint(0, 24 if kind == "long" else 4)):
            x = rng.random()
            if first:
                x = 0.9
            if x < (0.45 if kind == "rest" else 0.2):
                page.append(["", rng.choice([r for r in REST if r != "total"]), ""])
            elif x < 0.28:
                page.append(["", "", ""])
            elif x < 0.34 and kind != "clean":
                page.append(["", case_of("total"), rng.choice([str(so_far), str(so_far), str(so_far + 5), ""])])
            else:
                carton += 1
                c = rng.choice(["C-%d" % carton, str(carton)])
                if not first and rng.random() < (0.6 if kind == "ditto" else 0.25):
                    c = rng.choice(["", '"', "do", "Do"])
                q = rng.choice([0, 1, 5, 12, 40, 1000000 if kind == "long" else 7])
                goods = rng.choice([g for g in GOODS if g != "Total"])
                page.append([c, goods, str(q)])
                so_far += q
                first = False
        if rng.random() < 0.55:
            page.append(["", case_of("carried forward"), rng.choice([str(so_far)] * 5 + [str(so_far + 2), ""])])
        pages.append(page[:30])
        if len(page) > 30:
            so_far = sum(int(r[2]) for q in pages for r in q if r[2] and r[0].lower() != "carton" and r[1].lower() not in ("carried forward", "brought forward", "total"))
    print(json.dumps({"pages": pages}, ensure_ascii=False))
