import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha Rao", "K. Iyer 2", "Zoya", "\u0906\u0936\u093e", "7 Hills Traders", "", "M/s 1,200"]


def num():
    return rng.choice([str(rng.randint(0, 9)), str(rng.randint(10, 99999)), "%d,%03d.%02d" % (rng.randint(1, 9), rng.randint(0, 999), rng.randint(0, 99)), "%d.%d" % (rng.randint(1, 900), rng.randint(0, 9)), "10.4.0.%d" % rng.randint(1, 20)])


def text():
    c = rng.randint(1, 3)
    pick = rng.randint(0, 9)
    if kind == "codes":
        pick = rng.choice([1, 2, 6, 7])
    if kind == "names":
        pick = rng.choice([0, 3, 8])
    return [
        lambda: 'order %s of "%s" refused: price %s too high' % (num(), rng.choice(NAMES), num()),
        lambda: "error E%d: no answer after %dms" % (40 + c, rng.randint(900, 4000)),
        lambda: "E%d" % (40 + c),
        lambda: 'login of "%s" failed' % rng.choice(NAMES),
        lambda: "no route to %s:%d." % (num(), rng.randint(80, 90)),
        lambda: "limit for NIFTY50 is %s, asked %s." % (num(), num()),
        lambda: "%s lines dropped on gw%d" % (num(), c),
        lambda: "retry %d,%d, then stop (v%d.%d)" % (rng.randint(1, 3), rng.randint(1, 3), c, rng.randint(0, 1)),
        lambda: '"%s" and "%s" share PAN-%s' % (rng.choice(NAMES), rng.choice(NAMES), num()),
        lambda: "queue full: %s" % num(),
    ][pick]()


print(t)
for _ in range(t):
    size = n if kind == "full" else rng.randint(0, n)
    at, lines = 33300, []
    for _ in range(size):
        at += rng.choice([0, 0, 1, 2]) if n > 500 else rng.choice([0, 1, 7, 60])
        lines.append({"at": "%02d:%02d:%02d" % (at // 3600, at // 60 % 60, at % 60), "text": text()})
    print(json.dumps({"lines": lines, "top": rng.randint(1, 4) if rng.random() < 0.7 else rng.randint(1, 20)}))
