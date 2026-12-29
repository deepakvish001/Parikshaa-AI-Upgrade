import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def clock(ms):
    return "%02d:%02d:%02d.%03d" % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)


print(t)
for _ in range(t):
    size = rng.randint(1, n) if n < 1000 else n
    pool = list(range(1, 40)) if n < 1000 else list(range(8000, 8000 + 4 * n))
    order_ids = pool[:]
    exch_ids = pool[:]
    rng.shuffle(order_ids)
    rng.shuffle(exch_ids)
    refs = ["%s-%d" % (rng.choice(["AM", "BK"]), k) for k in rng.sample(range(1, 30 if n < 1000 else 9000), 4 if n < 1000 else n // 8)]
    at = 33302000
    out = []
    while len(out) < size and len(order_ids) > 6:
        ref = rng.choice(refs) if rng.random() < 0.6 else refs[0]
        trail = []
        ses = "session=S%d" % rng.randint(1, 3)
        for _ in range(rng.choice([1, 1, 2])):
            o = order_ids.pop()
            tie = "gateway ref=%s order=%d %s msg=order accepted" % (ref, o, ses)
            some = ["risk order=%d rule=%d msg=checked" % (o, rng.randint(1, 20)), "risk order=%d %s msg=margin low" % (o, ses)][: rng.randint(0, 2)]
            sent = []
            if rng.random() < 0.7:
                x = exch_ids.pop()
                sent = ["link order=%d exch=%d msg=sent to exchange" % (o, x)] + ["link %sexch=%d msg=%s" % (rng.choice(["", "try=1 "]), x, rng.choice(["filled 100 of 100", "refused by exchange", "no reply"]))] * rng.randint(0, 2)
                if rng.random() < (0.8 if kind == "late" else 0.2):
                    sent.reverse()
            part = [tie] + some + sent
            if rng.random() < (0.8 if kind == "late" else 0.2):
                part = part[1:] + [tie]
            trail += part
        if rng.random() < 0.3:
            trail.insert(0, "app ref=%s %s msg=button pressed" % (ref, ses))
        if rng.random() < (0.7 if kind == "talk" else 0.2):
            trail.append("%s %s msg=same limit as order=%d exch=%d ref=%s msg=again" % (rng.choice(["risk", "gateway"]), ses, rng.choice(pool), rng.choice(pool), rng.choice(refs)))
        for text in trail:
            at += rng.randint(0, 40)
            out.append(clock(at) + " " + text)
        if kind != "late" and len(out) > 3 and rng.random() < 0.5:
            i = len(out) - 1 - rng.randint(0, 2)
            out[i - 1], out[i] = out[i], out[i - 1]
    ask = refs[0] if rng.random() < 0.8 else rng.choice(refs + ["AM-0", "AM"])
    print(json.dumps({"ref": ask, "lines": out[:size]}))
