import json


def half_up(x, d):
    """x / d as the nearest whole number; a half goes up. This helper is right."""
    return (2 * x + d) // (2 * d)


def coupon_off(coupon, goods):
    """How many paise the coupon takes off goods of this price. This helper is right."""
    if coupon is None:
        return 0
    if "percent" in coupon:
        return min(coupon["max"], half_up(goods * coupon["percent"], 100))
    return min(coupon["paise"], goods)


def spread(off, goods):
    """Divide `off` among the lines in proportion to `goods`; single paise left over
    go to the first lines. The shares add up to `off`. This helper is right."""
    whole = sum(goods)
    shares = [off * amount // whole for amount in goods]
    for i in range(off - sum(shares)):
        shares[i] += 1
    return shares


def till_slip(lines, coupon, card):
    goods = [line["qty"] * line["price"] for line in lines]
    off = coupon_off(coupon, sum(goods))
    shares = spread(off, goods)
    by_rate = {}
    dearest = goods.index(max(goods))
    for line, amount, share in zip(lines, goods, [min(off, g) if i == dearest else 0 for i, g in enumerate(goods)]):
        by_rate[line["rate"]] = by_rate.get(line["rate"], 0) + amount - share
    tax = {str(rate): half_up(amount * rate, 100) for rate, amount in by_rate.items()}
    owed = sum(goods) - off + sum(tax.values())
    used = min(card, owed)
    return {
        "lines": [[line["item"], amount, share] for line, amount, share in zip(lines, goods, shares)],
        "tax": tax,
        "card": used,
        "to_pay": owed - used,
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(till_slip(case["lines"], case["coupon"], case["card"]), sort_keys=True))


main()
