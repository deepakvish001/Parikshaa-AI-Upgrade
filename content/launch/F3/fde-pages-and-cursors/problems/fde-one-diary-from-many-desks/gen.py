import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import datetime, timedelta
seed, t, n, most, kind = A[0], A[1], A[2], A[3], A[4]
NAMES = ["coins", "photos", "manuscripts", "London loans", "textiles", "bronzes", "\u0938\u093f\u0915\u094d\u0915\u0947", "maps"]
AWAY = ["+05:30", "Z", "-05:00", "+00:00", "+05:45", "+01:00"]
START = datetime(2026, rng.randint(1, 12), 28, 22, 0, 0)


def written(moment, away):
    if away == "Z":
        return moment.strftime("%Y-%m-%dT%H:%M:%S") + "Z"
    shift = timedelta(hours=int(away[1:3]), minutes=int(away[4:6])) * (1 if away[0] == "+" else -1)
    return (moment + shift).strftime("%Y-%m-%dT%H:%M:%S") + away


print(t)
for case in range(t):
    desks, total = [], 0
    names = NAMES[:]
    rng.shuffle(names)
    for d in range(8 if kind == "long" else rng.randint(1, 5)):
        home = rng.choice(AWAY)
        clock = rng.choice([0, 0, 0, 40]) if kind != "ties" else 0
        pages = []
        for _ in range(n if kind == "long" else rng.randint(1, n)):
            size = 0 if kind != "long" and rng.random() < (0.5 if kind == "gaps" else 0.15) else rng.randint(1, most)
            page = []
            for _ in range(size):
                clock += rng.choice([0, 0, 0, 1]) if kind == "ties" else rng.choice([0, 1, 5, 20, 90])
                away = rng.choice(AWAY) if kind == "zones" else home
                total += 1
                page.append({"at": written(START + timedelta(minutes=clock), away), "object": "%s-%d" % (rng.choice("CPMX"), rng.randint(1, 99))})
            pages.append(page)
        desks.append({"name": names[d], "pages": pages})
    need_ = rng.randint(1, total + 2) if rng.random() < 0.5 else rng.randint(1, max(1, total // 3))
    if kind == "long":
        need_ = min(1000, total // 2)
    print(json.dumps({"need": need_, "desks": desks}))
