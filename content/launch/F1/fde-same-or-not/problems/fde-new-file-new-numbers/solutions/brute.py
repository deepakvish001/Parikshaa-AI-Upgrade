import json

for _ in range(int(input())):
    case = json.loads(input())
    old, groups, free = case["old"], case["groups"], case["next_number"]
    heir = {}
    for number in sorted(set(old.values())):
        counts = [sum(old.get(key) == number for key in group) for group in groups]
        if counts and max(counts) > 0:
            heir[number] = counts.index(max(counts))
    numbers, moved = [], []
    for g in range(len(groups)):
        mine = [number for number in heir if heir[number] == g]
        if mine:
            numbers.append(mine[0])
            moved += [[number, mine[0]] for number in mine[1:]]
        else:
            numbers.append(free)
            free += 1
    print(json.dumps({"numbers": numbers, "moved": sorted(moved), "next_number": free}, sort_keys=True))
