# Args: seed copies scans. Lendings, renewals and returns; many in one minute, some returns unscanned, some rows late.
import datetime
import random

seed, c, n = map(int, input().split())
rng = random.Random(seed)
clock = {i: datetime.datetime(2026, 1, 5, 9, 0) + datetime.timedelta(minutes=rng.randint(0, 9000)) for i in range(c)}
holder = {}
events = []
while len(events) < n:
    i = rng.randrange(c)
    if rng.random() < 0.6:
        clock[i] += datetime.timedelta(minutes=rng.choice([1, 45, 1500, 20000]))
    if i in holder:
        k = rng.random()
        if k < 0.6:
            events.append((clock[i], i, "R", holder.pop(i)))
        elif k < 0.8:
            events.append((clock[i], i, "N", holder[i]))
        else:
            holder[i] = rng.randint(1, c)
            events.append((clock[i], i, "I", holder[i]))
    else:
        holder[i] = rng.randint(1, c)
        events.append((clock[i], i, "I", holder[i]))
key = {}
for j, e in enumerate(events):
    night = rng.random() < 0.15
    key.setdefault((e[1], e[0]), (e[0] + datetime.timedelta(days=rng.randint(1, 60)) if night else e[0]))
order = sorted(range(len(events)), key=lambda j: (key[(events[j][1], events[j][0])], j))
rows = []
for no, j in enumerate(order, 1):
    at, i, ev, m = events[j]
    rows.append(f"({no}, '{4000 + i}', '{ev}', '{at:%Y-%m-%d %H:%M}', 'M-{m}')")
for i in range(0, n, 500):
    print("INSERT INTO SCAN_LOG VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
