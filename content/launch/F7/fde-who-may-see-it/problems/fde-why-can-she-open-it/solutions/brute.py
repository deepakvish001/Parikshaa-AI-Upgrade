import json


def ways_from(person, groups):
    best = {person: [person]}
    changed = True
    while changed:
        changed = False
        for g, members in groups.items():
            for m in members:
                if m in best and g not in best[m]:
                    way = best[m] + [g]
                    if g not in best or (len(way), way) < (len(best[g]), best[g]):
                        best[g] = way
                        changed = True
    return best


for _ in range(int(input())):
    c = json.loads(input())
    out = []
    for a in c["asks"]:
        best = ways_from(a["person"], c["groups"])
        answer = {"open": False, "way": []}
        for names, is_open in ((a["readers"], True), (a["walls"], False)):
            ways = [best[x] for x in names if x in best]
            if ways:
                answer = {"open": is_open, "way": min(ways, key=lambda w: (len(w), w))}
        out.append(answer)
    print(json.dumps(out, sort_keys=True))
