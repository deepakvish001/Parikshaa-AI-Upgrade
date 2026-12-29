import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
TOPICS = ["hostel/gate", "hostel/guests", "hostel/मेस", "exam/late-fee", "exam/hall-ticket", "exam/calculator"]


def date(x):
    x = max(0, min(x, 28 * 24 - 1))
    return "%d-%02d-%02d" % (2025 + x // 336, x % 336 // 28 + 1, x % 28 + 1)


print(t)
for _ in range(t):
    m = n if kind == "big" else rng.randint(0, n)
    day = rng.randint(100, 500)
    topics = TOPICS[:rng.randint(1, 6 if kind != "tie" else 2)]
    ps = []
    for i in range(m):
        near = [0, 0, 1, -1, 2, -2, 5, -5]
        starts = day + (rng.choice(near) if rng.random() < (0.8 if kind in ("tie", "edge") else 0.25) else rng.randint(-120, 60))
        issued = starts + rng.choice([-20, -5, -1, 0, 0, 3, 15])
        ends = None
        if rng.random() < (0.6 if kind == "edge" else 0.3):
            ends = max(starts, day + rng.choice(near) if rng.random() < 0.6 else starts + rng.randint(0, 40))
        topic = None if rng.random() < 0.2 else rng.choice(topics)
        text = None if topic is not None and rng.random() < 0.15 else "Rule text %d" % rng.randint(1, 99)
        ps.append({"id": "C-%d" % (i + 1), "topic": topic, "issued": date(issued), "starts": date(starts), "ends": None if ends is None else date(ends), "text": text})
    rng.shuffle(ps)
    print(json.dumps({"passages": ps, "day": date(day)}))
