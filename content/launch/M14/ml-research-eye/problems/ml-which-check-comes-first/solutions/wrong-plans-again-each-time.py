import sys
from fractions import Fraction


def is_over(causes, fix, shows):
    if len({fix[h] for h in causes}) == 1:
        return True
    return all(len({row[h] for h in causes}) == 1 for row in shows)


def split(causes, row):
    out = {}
    for h in causes:
        out.setdefault(row[h], []).append(h)
    return list(out.values())


def fixed_plan(fix, price, kit, kit_price, shows):
    best = None
    for bits in range(2 ** len(price)):
        chosen = [e for e in range(len(price)) if bits >> e & 1]
        groups = [list(range(len(fix)))]
        for e in chosen:
            groups = [part for g in groups for part in split(g, shows[e])]
        if all(is_over(g, fix, shows) for g in groups):
            cost = sum(price[e] for e in chosen) + sum(kit_price[k - 1] for k in {kit[e] for e in chosen} if k)
            if best is None or cost < best:
                best = cost
    return best


def expected(causes, paid, weight, fix, price, kit, kit_price, shows):
    if is_over(causes, fix, shows):
        return Fraction(0)
    all_w = sum(weight[h] for h in causes)
    best = None
    for e in range(len(price)):
        groups = split(causes, shows[e])
        if len(groups) == 1:
            continue
        cost = Fraction(price[e])
        if kit[e] and kit[e] not in paid:
            cost += kit_price[kit[e] - 1]
        for g in groups:
            share = Fraction(sum(weight[h] for h in g), all_w)
            cost += share * expected(g, paid | {kit[e]}, weight, fix, price, kit, kit_price, shows)
        if best is None or cost < best:
            best = cost
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        H, E, K = data[at:at + 3]
        at += 3
        weight, fix, kit_price = data[at:at + H], data[at + H:at + 2 * H], data[at + 2 * H:at + 2 * H + K]
        at += 2 * H + K
        price, kit, shows = [], [], []
        for _ in range(E):
            price.append(data[at])
            kit.append(data[at + 1])
            shows.append(data[at + 2:at + 2 + H])
            at += 2 + H
        x = expected(list(range(H)), frozenset(), weight, fix, price, kit, kit_price, shows)
        print(fixed_plan(fix, price, kit, kit_price, shows), x.numerator, x.denominator)


main()
