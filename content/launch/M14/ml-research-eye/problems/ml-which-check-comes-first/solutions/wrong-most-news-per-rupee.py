import sys
import math
import numpy as np


def is_over(causes, fix, shows):
    if len({fix[h] for h in causes}) == 1:
        return True
    return all(len({row[h] for h in causes}) == 1 for row in shows)


def fixed_plan(fix, price, kit, kit_price, shows):
    H, E = len(fix), len(price)
    over = {}
    best = math.inf
    stack = [(0, ((tuple(range(H))),), 0, 0)]
    while stack:
        e, groups, paid, cost = stack.pop()
        if cost >= best:
            continue
        for g in groups:
            if g not in over:
                over[g] = is_over(g, fix, shows)
        groups = tuple(g for g in groups if not over[g])
        if not groups:
            best = cost
            continue
        if e == E:
            continue
        parts = []
        for g in groups:
            by = {}
            for h in g:
                by.setdefault(shows[e][h], []).append(h)
            parts += [tuple(p) for p in by.values()]
        more = price[e]
        if kit[e] and not paid >> kit[e] & 1:
            more += kit_price[kit[e] - 1]
        stack.append((e + 1, groups, paid, cost))
        if len(parts) > len(groups):
            stack.append((e + 1, tuple(parts), paid | 1 << kit[e], cost + more))
    return best


def adaptive_plan(weight, fix, price, kit, kit_price, shows):
    H, E = len(fix), len(price)
    heavy = [0] * (1 << H)
    for s in range(1, 1 << H):
        low = s & -s
        heavy[s] = heavy[s ^ low] + weight[low.bit_length() - 1]
    masks = []
    for row in shows:
        by = {}
        for h, x in enumerate(row):
            by[x] = by.get(x, 0) | 1 << h
        masks.append(list(by.values()))
    known = {}

    def ways(s):
        """What each useful check would leave, or nothing when the search is over."""
        causes = [h for h in range(H) if s >> h & 1]
        if is_over(causes, fix, shows):
            return []
        out = []
        for e in range(E):
            left = [s & m for m in masks[e] if s & m]
            if len(left) > 1:
                out.append((price[e] * heavy[s], kit[e], left))
        return out

    splits = {}

    def rest(s, paid):
        key = (s, paid)
        if key in known:
            return known[key]
        if s not in splits:
            splits[s] = ways(s)
        best = math.inf if splits[s] else 0
        def news(way):
            c, k, left = way
            if k and not paid >> k & 1:
                c += kit_price[k - 1] * heavy[s]
            return -sum(heavy[p] / heavy[s] * math.log(heavy[p] / heavy[s]) for p in left) / c
        for cost, k, left in sorted(splits[s], key=news, reverse=True)[:1]:
            if k and not paid >> k & 1:
                cost += kit_price[k - 1] * heavy[s]
            now = paid | 1 << k if k else paid
            for part in left:
                if cost >= best:
                    break
                cost += rest(part, now)
            if cost < best:
                best = cost
        known[key] = best
        return best

    top, bottom = rest((1 << H) - 1, 0), heavy[-1]
    g = math.gcd(top, bottom)
    return top // g, bottom // g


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
        top, bottom = adaptive_plan(weight, fix, price, kit, kit_price, shows)
        print(fixed_plan(fix, price, kit, kit_price, shows), top, bottom)


main()
