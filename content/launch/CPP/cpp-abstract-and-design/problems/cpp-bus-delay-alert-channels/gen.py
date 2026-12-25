import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
subs = sends = 0
for t in range(q):
    cap = 100 if kind != "few" else max(2, q - 200)
    add = subs < cap and (rng.random() < (0.45 if q < 100 else 0.1) or (kind == "full" and subs < 100) or sends >= 200)
    if kind == "nobody":
        add = False
    if not add and sends >= 200:
        print("add", "sms", "z")
        continue
    if add:
        k = {"apps": "app", "speakers": "speaker", "sms": "sms"}.get(kind) or rng.choice(["sms", "app", "speaker"])
        print("add", k, "".join(rng.choice("abcd") for _ in range(rng.randint(1, 8))))
        subs += 1
    else:
        size = rng.choice([1, 2, 11, 12, 13, 30] if kind != "long" else [30])
        msg = "".join(rng.choice("abxyz09-") for _ in range(size))
        r = rng.random()
        if r < 0.35:
            msg = "!" + msg[1:]
        elif r < 0.55 and size > 1:
            msg = msg[:-1] + "!"
        print("send", msg)
        sends += 1
