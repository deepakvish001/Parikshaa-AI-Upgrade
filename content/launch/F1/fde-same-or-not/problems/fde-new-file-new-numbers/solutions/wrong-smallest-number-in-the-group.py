import json
from collections import Counter


def carry_numbers(old, groups, next_number):
    best = {}
    for g, group in enumerate(groups):
        for number, count in Counter(old[k] for k in group if k in old).items():
            if number not in best or count > best[number][0]:
                best[number] = (count, g)
    inherits = [[] for _ in groups]
    for number, (_, g) in best.items():
        inherits[g].append(number)
    numbers, moved = [], []
    for mine in [sorted({old[k] for k in group if k in old}) for group in groups]:
        if mine:
            keep = min(mine)
            moved += [[number, keep] for number in mine if number != keep]
        else:
            keep = next_number
            next_number += 1
        numbers.append(keep)
    return {"numbers": numbers, "moved": moved, "next_number": next_number}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = carry_numbers(case["old"], case["groups"], case["next_number"])
        print(json.dumps({"numbers": got["numbers"], "moved": sorted(got["moved"]), "next_number": got["next_number"]}, sort_keys=True))


main()
