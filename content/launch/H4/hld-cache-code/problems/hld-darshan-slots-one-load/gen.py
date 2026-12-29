import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, keep, days, kind = A[0], A[1], A[2], A[3], A[4]
names = [f"d{i + 1}" for i in range(days)]
slow = {"mix": 0.4, "crowd": 0.12, "booking": 0.3, "sick": 0.4}[kind]
out, now, count = [], 0, 0
open_load, kept, going = {}, {}, {}
k = 0
while len(out) < n:
    now += rng.choice([0, 0, 0, 1, 1, 2] if rng.random() < 0.95 else [keep, max(0, keep - 1)])
    r = rng.random()
    if going and r < slow:
        load = rng.choice(list(going))
        day = going.pop(load)
        fails = rng.random() < (0.6 if kind == "sick" else 0.15)
        out.append(f"fail {now} {load}" if fails else f"answer {now} {load} {rng.choice([0, rng.randint(1, 5000)])}")
        if open_load.get(day) == load:
            del open_load[day]
            if not fails:
                kept[day] = now + keep
    elif r > (0.75 if kind == "booking" else 0.92):
        day = rng.choice(list(open_load.keys()) or names) if rng.random() < 0.7 else rng.choice(names)
        out.append(f"booked {now} {day}")
        open_load.pop(day, None)
        kept.pop(day, None)
    else:
        day = rng.choice(names)
        k += 1
        out.append(f"ask {now} p{k} {day}")
        if now >= kept.get(day, 0) and day not in open_load:
            count += 1
            open_load[day] = count
            going[count] = day
print(len(out) + 1)
print(keep)
print("\n".join(out))
