import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, c, h, kind = A[1], A[2], A[3], A[4]
TOP = 10**9
out = []
ids = rng.sample(range(1, 10**5 + 1), min(q, 10**5)) if q > 100 else rng.sample(range(1, 31), min(q, 30))
made = []
t = rng.randint(1, 3)


def book(pr):
    x = ids[len(made) % len(ids)]
    made.append(x)
    out.append(f"BOOK {t} {x} {pr}")


def known():
    if not made or rng.random() < 0.04:
        return rng.randint(1, 10**5 if q > 100 else 30)
    if rng.random() < 0.5:
        return made[-rng.randint(1, min(len(made), max(3, 2 * min(c, 50))))]
    return rng.choice(made)


if kind == "scan":
    while len(out) < q * 2 // 3:
        t += 1 if rng.random() < 0.1 else 0
        book(rng.choice([1, 2, 3]))
    while len(out) < q:
        t += 1
        out.append(f"STATUS {t} {known()}" if rng.random() < 0.8 else f"REPORT {t}")
elif kind == "flood":
    while len(out) < q * 2 // 3:
        book(rng.choice([1, 2, 3]))
    while len(out) < q - 1:
        t += rng.randint(0, 2)
        out.append(f"{rng.choice(['CANCEL', 'CANCEL', 'PAY', 'STATUS'])} {t} {known()}")
    t = TOP
    out.append(f"REPORT {t}")
elif kind == "cascade":
    while len(out) < q * 3 // 4:
        book(rng.choice([1, 2, 3]))
    out.append(f"REPORT {t}")
    t = TOP
    out.append(f"REPORT {t}")
    while len(out) < q:
        out.append(f"STATUS {t} {known()}")
else:
    names = ["BOOK", "PAY", "CANCEL", "STATUS", "REPORT"]
    weight = {"random": [5, 2, 2, 3, 1], "wait": [7, 0, 1, 3, 2], "bump": [7, 2, 1, 2, 2],
              "edge": [5, 1, 1, 4, 2], "paid": [5, 5, 2, 2, 1]}[kind]
    while len(out) < q:
        if kind == "edge":
            t += rng.choice([0, 0, 1, max(0, h - 1), h, 2 * h])
        elif kind == "wait":
            t += rng.choice([0, 0, 0, 1, 1, 2, 3 * h])
        elif kind == "bump":
            t += rng.choice([0, 0, 0, 1])
        else:
            t += rng.choice([0, 1, 1, 2, rng.randint(0, max(1, h // 2))])
        t = min(t, TOP)
        cmd = rng.choices(names, weight)[0]
        if cmd == "BOOK":
            if made and rng.random() < 0.05:
                out.append(f"BOOK {t} {rng.choice(made)} {rng.randint(1, 3)}")
            else:
                pr = rng.choice([1, 1, 2, 3])
                if kind == "bump":
                    pr = min(3, 1 + len(out) * 3 // q + (rng.random() < 0.2))
                book(pr)
        elif cmd == "REPORT":
            out.append(f"REPORT {t}")
        else:
            out.append(f"{cmd} {t} {known()}")
out = out[:q]
print(c, h, len(out))
print("\n".join(out))
