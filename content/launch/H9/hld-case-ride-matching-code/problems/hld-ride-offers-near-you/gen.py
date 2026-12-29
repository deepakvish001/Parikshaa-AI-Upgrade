import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, towns, per, reach, wait, fresh, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
# Towns lie far apart, so the small simulation here looks only at the drivers of one town.
place, busy, trip, pick, tried, opened, past = {}, set(), set(), {}, {}, {}, []
out = []
side = 1
while side * side < towns:
    side += 1

def spot(t):
    wide = 3 * reach if kind != "close" else max(2, reach)
    step = 1 if kind != "close" else max(1, reach // 3)
    a, b = rng.randint(0, wide), rng.randint(0, wide)
    return (t % side) * 6 * reach + a // step * step, (t // side) * 6 * reach + b // step * step

def search(now, ride):
    t, px, py = pick[ride]
    best = None
    for d in range(t * per + 1, t * per + per + 1):
        if d in place and d not in busy and d not in tried[ride]:
            x, y, when = place[d]
            g = (x - px) ** 2 + (y - py) ** 2
            if g <= reach * reach and now - when <= fresh and (best is None or (g, d) < best):
                best = (g, d)
    if best:
        opened[ride] = (best[1], now)
        busy.add(best[1])
        tried[ride].add(best[1])
        past.append((best[1], ride))

def send(now, d):
    x, y = spot((d - 1) // per)
    place[d] = (x, y, now)
    out.append(f"at {now} {d} {x} {y}")

now, rides = 0, 0
everyone = list(range(1, towns * per + 1))
rng.shuffle(everyone)
for d in everyone[: n * 2 // 5]:
    send(0, d)
while len(out) < n:
    jump = rng.choice([0, 0, 0, 1, 1, 2] if kind != "big" else [0] * 9 + [1])
    if kind == "silent" and rng.random() < 0.1:
        jump = wait
    for _ in range(jump):
        now += 1
        ended = sorted(r for r, (d, made) in opened.items() if made + wait == now)
        for r in ended:
            busy.discard(opened.pop(r)[0])
        for r in ended:
            search(now, r)
    dice = rng.random()
    if dice < 0.24:
        send(now, rng.choice(everyone))
    elif dice < 0.52 or not past:
        rides += 1
        t = rng.randrange(towns)
        x, y = spot(t)
        pick[rides], tried[rides] = (t, x, y), set()
        out.append(f"ask {now} {rides} {x} {y}")
        search(now, rides)
    elif dice < (0.82 if kind != "silent" else 0.65) and opened:
        r = rng.choice(sorted(opened)[:40])
        d = opened[r][0]
        if rng.random() < 0.45:
            out.append(f"yes {now} {d} {r}")
            del opened[r]
            trip.add(d)
        else:
            out.append(f"no {now} {d} {r}")
            busy.discard(d)
            del opened[r]
            search(now, r)
    elif dice < 0.92:
        d, r = rng.choice(past[-30:])
        word = rng.choice(["yes", "yes", "no"])
        out.append(f"{word} {now} {d} {r}")
        if opened.get(r, (0, 0))[0] == d:
            del opened[r]
            if word == "yes":
                trip.add(d)
            else:
                busy.discard(d)
                search(now, r)
    else:
        d = rng.choice(sorted(trip)) if trip and rng.random() < 0.85 else rng.choice(everyone)
        out.append(f"done {now} {d}")
        if d in trip:
            trip.discard(d)
            busy.discard(d)
print(len(out) + 1)
print(reach, wait, fresh)
print("\n".join(out))
