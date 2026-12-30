import json

q = int(input())
s = json.loads(input())
near, window = s["near"], s["window"]
pings, asks, price, promises = [], [], dict.fromkeys(near, 100), []


def counts(area, now):
    """Own riders and own free cabs of one area, from the whole history."""
    riders = {r for t, a, r in asks if a == area and now - t < window}
    cabs = 0
    for cab in {p[2] for p in pings}:
        at, _, _, where = max((p for p in pings if p[2] == cab), key=lambda p: p[:2])
        cabs += where == area and now - at < window
    return len(riders), cabs


for i in range(q - 1):
    kind, now, *w = input().split()
    now = int(now)
    if kind == "ping":
        pings.append((int(w[0]), i, w[1], w[2]))
    elif kind == "ask":
        asks.append((now, w[0], w[1]))
        good = [p for t, a, r, p in promises if (a, r) == (w[0], w[1]) and now - t < s["hold"]]
        if not good:
            promises.append((now, w[0], w[1], price[w[0]]))
            good = [price[w[0]]]
        print(w[1], good[-1])
    else:
        own = {a: counts(a, now) for a in near}
        for a in near:
            demand = sum(own[b][0] for b in [a, a] + near[a])
            supply = sum(own[b][1] for b in [a, a] + near[a])
            target = 100
            if demand > supply:
                target = s["cap"]
                while supply and target * supply > 100 * demand:
                    target -= 1
            old, moved = price[a], 0
            while old != target and moved < s["step"] and 2 * moved < abs(target - old):
                moved += 1
            price[a] = old + moved if target > old else old - moved
        print("tick", now, *(f"{a}={price[a]}" for a in sorted(price)))
