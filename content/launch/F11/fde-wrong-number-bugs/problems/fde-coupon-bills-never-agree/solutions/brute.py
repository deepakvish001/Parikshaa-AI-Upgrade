import json
from fractions import Fraction


def nearest(x):
    return int((x + Fraction(1, 2)) // 1)


def slip(case):
    lines, coupon = case["lines"], case["coupon"]
    goods = [x["qty"] * x["price"] for x in lines]
    whole = sum(goods)
    if coupon is None:
        off = 0
    elif "paise" in coupon:
        off = min(whole, coupon["paise"])
    else:
        off = min(coupon["max"], nearest(Fraction(whole * coupon["percent"], 100)))
    share = [int(Fraction(off * g, whole)) for g in goods]
    i = 0
    while sum(share) < off:
        share[i] += 1
        i += 1
    tax = {}
    for rate in (0, 5, 18):
        left = [g - s for g, s, x in zip(goods, share, lines) if x["rate"] == rate]
        if left:
            tax[str(rate)] = nearest(Fraction(sum(left) * rate, 100))
    owed = whole - off + sum(tax.values())
    used = case["card"] if case["card"] < owed else owed
    return {"lines": [[x["item"], g, s] for x, g, s in zip(lines, goods, share)], "tax": tax, "card": used, "to_pay": owed - used}


for _ in range(int(input())):
    print(json.dumps(slip(json.loads(input())), sort_keys=True))
