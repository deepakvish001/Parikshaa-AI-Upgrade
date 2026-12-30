import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json


def cheapest(need):
    """The smallest sum of the normal day's fleet over all rules: here least climbs by 1 from the bottom."""
    best = None
    per, days = need["per_server"], need["days"]
    for target in range(100, 9, -1):
        ask = {d: [(n * 100 + target * per - 1) // (target * per) for n in c] for d, c in days.items()}
        for hold in range(min(9, len(days["normal"]) + 1)):
            f = {d: [max([0] + w[max(0, i - 1 - hold):i]) for i in range(len(w))] for d, w in ask.items()}
            if max(map(max, f.values())) > need["quota"] or (best is not None and sum(f["normal"]) >= best):
                break
            least = 1
            for day, c in days.items():  # each day by itself pushes least up, and none ever lets it down again
                while least <= min(200, need["quota"]):
                    lost = 0
                    for i, n in enumerate(c):
                        x = max(least, f[day][i])
                        if day == "outage" and i == need["cut_at"]:
                            x = x * (need["zones"] - 1) // need["zones"]
                        lost += max(0, n - x * per)
                    if lost <= need["lost_limit"][day]:
                        break
                    least += 1 if least < 12 else max(1, min(least // 40, (lost - need["lost_limit"][day]) // per // len(c)))
            if least > min(200, need["quota"]):
                continue
            total = sum(max(least, x) for x in f["normal"])
            best = total if best is None else min(best, total)
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    per = rng.choice([20, 50, 100] if small else [100, 200, 500])
    slots = rng.randint(6, 8) if small else rng.randint(24, 36)
    top = rng.randint(3, 6) if small else rng.randint(20, 60)

    def day(height, waves, base):
        peaks = [(rng.randrange(1, slots), rng.randint(70, 100)) for _ in range(waves)]
        wide = rng.choice([1, 2]) if kind == "waves" or small else rng.choice([2, 4, 6])
        calls = []
        for i in range(slots):
            near = max(max(0, 1 - abs(i - p) / wide) * h for p, h in peaks)
            calls.append(int(max(base + rng.randint(-4, 4), near) * height * per / 100))
        return calls

    base = rng.randint(15, 45)
    days = {
        "normal": day(top, 3 if kind == "waves" else 1, base),
        "festival": day(top * rng.randint(130, 220) // 100, 3 if kind == "waves" else 2, base),
        "outage": day(top, 2 if kind == "waves" else 1, base),
    }
    cut = rng.randrange(1, slots)
    if kind == "zone":
        cut = max(range(slots), key=lambda i: days["outage"][i])
    share = {"normal": rng.choice([0, 1, 3]), "festival": rng.choice([2, 5, 10]), "outage": rng.choice([1, 3, 8])}
    need = {
        "days": days, "per_server": per, "zones": rng.choice([2, 3, 3, 4]), "cut_at": cut,
        "lost_limit": {d: sum(c) * share[d] // 100 for d, c in days.items()},
        "quota": max(2, max(days["festival"]) * rng.randint(100, 220) // (100 * per)),
        "price": rng.randint(1, 40), "budget": 1,
    }
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = top * slots * need["price"] * 2
    else:
        bill = low * need["price"]
        need["budget"] = bill - 1 if bill > 1 and rng.random() < 0.12 else bill + bill * rng.choice([0, 0, 1, 3]) // 100
    print(json.dumps(need))
    made += 1
