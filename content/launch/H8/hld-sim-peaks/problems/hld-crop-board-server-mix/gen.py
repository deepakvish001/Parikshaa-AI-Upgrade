import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json


def cheapest(need):
    """Per number of full contracts, walk the market contracts up and keep the bill by what each more one saves."""
    days_all, best = sum(d for d, _ in need["kinds"]), None
    hours = [(d, s, need["open"] <= h < need["close"]) for d, w in need["kinds"] for h, s in enumerate(w)]
    for full in range(max(s for _, s, _ in hours) + 1):
        if any(s - full > need["spare"] for _, s, m in hours if not m):
            continue
        cash = need["cash"] - full * need["full_deposit"]
        bill = days_all * full * need["full_price"] + need["hour_price"] * sum(d * max(0, s - full) for d, s, _ in hours)
        left = [(d, s - full) for d, s, m in hours if m and s > full]
        market = 0
        while cash >= 0:
            if all(s - market <= need["spare"] for _, s in left):
                best = bill if best is None else min(best, bill)
            if all(s <= market for _, s in left):
                break
            bill += days_all * need["market_price"] - need["hour_price"] * sum(d for d, s in left if s > market)
            market += 1
            cash -= need["market_deposit"]
    return best


seed, t, size, kind = A[0], A[1], A[2], A[3]
print(t)
made = 0
while made < t:
    small = size == "small"
    top = rng.randint(5, 14) if small else rng.randint(60, 300)
    opens = rng.randint(4, 9)
    closes = opens + rng.randint(5, 11)
    kinds = []
    for i in range(rng.choice([1, 2, 2]) if small else rng.randint(2, 4)):
        high = 100 if i == 0 else rng.randint(35, 80)
        night = rng.randint(10, 45)
        wanted = [max(0, top * (rng.randint(high - 25, high) if opens - (h % 3 == 0) <= h < closes else rng.randint(night // 2, night)) // 100) for h in range(24)]
        wanted[rng.randrange(opens, closes)] = top * high // 100
        kinds.append([rng.randint(3, 12) if i == 0 and kind != "flat" else rng.randint(10, 60), wanted])
    hour = rng.randint(8, 30)
    need = {
        "kinds": kinds, "open": opens, "close": closes,
        "full_price": hour * 24 * rng.randint(30, 60) // 100,
        "market_price": hour * (closes - opens) * rng.randint(40, 80) // 100,
        "hour_price": hour,
        "full_deposit": rng.randint(20, 90), "market_deposit": rng.randint(5, 50),
        "spare": top * (rng.randint(5, 30) if kind == "scarce" else rng.randint(25, 80)) // 100,
        "cash": 10**6, "budget": 1,
    }
    if kind == "cash" or rng.random() < 0.3:
        need["cash"] = top * rng.randint(10, 45)
    low = cheapest(need)
    if low is None:
        if rng.random() < 0.9:
            continue
        need["budget"] = 10**9
    else:
        need["budget"] = low - 1 if rng.random() < 0.12 else low + low * rng.choice([0, 0, 1, 2]) // 100
    print(json.dumps(need))
    made += 1
