import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, people, crash, kind = A[0], A[1], A[2], A[3], A[4]
names = ["ravi", "meena", "asha", "om", "sunita", "kabir", "jo", "farida"][:people]
out, live, used, last, crashes = [], [], set(), "", 0


def fresh():
    while True:
        base = rng.choice(live) if live and rng.random() < 0.6 else rng.randint(1, 9 if n < 100 else 3000)
        b = base * 10 + rng.randint(0, 9) if rng.random() < 0.6 else rng.randint(1, 40 if n < 100 else 9000)
        if b not in used and b <= 10**6:
            used.add(b)
            return b


while len(out) < n:
    r = rng.random()
    if last and crashes < 100 and rng.random() < crash / 100:
        size = len(str(len(last))) + 1 + len(last)
        keep = rng.choice([size - 1, size - 1, size - 2, size, rng.randint(1, size), 100])
        out.append(f"crash {keep}")
        crashes += 1
        live, last = [], ""
        for p in names[:3]:
            out.append(f"owes {p}")
    elif r < 0.45 or not live:
        b = rng.choice(live) if live and rng.random() < 0.4 else fresh()
        if b not in live:
            live.append(b)
        top = 100000 if kind == "big" else 300
        last = f"add {b} {rng.choice(names)} {rng.randint(-top // 3, top)}"
        out.append(last)
    elif r < 0.75:
        b = max(live) if rng.random() < 0.6 else rng.choice(live)
        live.remove(b)
        last = f"done {b}"
        out.append(last)
    else:
        out.append(f"owes {rng.choice(names)}")
print(len(out))
print("\n".join(out))
