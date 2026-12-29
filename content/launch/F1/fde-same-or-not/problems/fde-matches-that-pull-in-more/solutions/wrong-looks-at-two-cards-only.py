import json


def join_matches(cards, matches, apart):
    group = {c["id"]: [c["id"]] for c in cards}
    year = {c["id"]: c["born"] for c in cards}
    foes = {c["id"]: [] for c in cards}
    for a, b in apart:
        foes[a].append(b)
        foes[b].append(a)
    refused = []
    born = dict(year)
    for a, b, _ in sorted(matches, key=lambda m: -m[2]):
        big, small = group[a], group[b]
        if big is small:
            continue
        if len(big) < len(small):
            big, small = small, big
        # the year of a group is kept under its first card
        one, two = born[a], born[b]
        clash = one is not None and two is not None and one != two
        if clash or any(group[f] is big for i in small for f in foes[i]):
            refused.append([a, b])
            continue
        year[big[0]] = two if one is None else one
        big.extend(small)
        for i in small:
            group[i] = big
    return {"groups": [g for i, g in group.items() if g[0] == i], "refused": refused}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = join_matches(case["cards"], case["matches"], case["apart"])
        print(json.dumps({"groups": sorted(sorted(g) for g in got["groups"]), "refused": got["refused"]}, sort_keys=True))


main()
