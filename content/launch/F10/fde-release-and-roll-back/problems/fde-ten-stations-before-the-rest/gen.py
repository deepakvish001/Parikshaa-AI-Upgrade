import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import hashlib
import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
FIRST = ["Lake", "Fort", "Market", "Airport", "River", "Temple", "Stadium", "Old Town", "Nehru", "Gandhi", "Château", "सागर"]
LAST = ["Road", "Gate", "Park", "Colony", "Junction", "East", "West", "Bridge"]


def bucket(v, name):
    return int(hashlib.sha256((v + "/" + name).encode()).hexdigest(), 16) % 100


print(t)
for _ in range(t):
    versions = sorted({(5, rng.randint(7, 12), rng.randint(0, 2)) for _ in range(rng.randint(1, 12 if kind == "big" else 5))})
    board = []
    for i, v in enumerate(versions):
        state = rng.choice(["open", "open", "open", "paused", "withdrawn"] if kind != "stop" else ["open", "paused", "withdrawn"])
        percent = rng.choice([0, 1, 5, 10, 25, 50, 75, 99, 100])
        if i == 0 and rng.random() < 0.85:
            state, percent = "open", 100
        board.append({"version": ".".join(map(str, v)), "percent": percent, "needs_model": rng.choice([1, 1, 1, 2, 3, 4]) if i else 1, "state": state})
    names = rng.sample([a + " " + b for a in FIRST for b in LAST], rng.randint(1, n))
    stations = []
    for name in names:
        runs = rng.choice(board)["version"]
        stations.append({"name": name, "runs": runs, "model": rng.randint(1, 5), "lane": rng.choice(["normal", "normal", "early", "careful"] if kind != "bucket" else ["normal"])})
    if kind == "bucket":
        r = rng.choice(board)
        r["percent"] = min(100, bucket(r["version"], stations[0]["name"]) + rng.randint(0, 1))
        r["state"] = "open"
    rng.shuffle(board)
    print(json.dumps({"stations": stations, "releases": board}))
