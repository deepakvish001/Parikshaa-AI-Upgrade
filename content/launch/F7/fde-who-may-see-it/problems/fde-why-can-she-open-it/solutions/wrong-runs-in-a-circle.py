import json


def explain(person, file, groups):
    holders = {}
    for g in sorted(groups):
        for m in set(groups[g]):
            holders.setdefault(m, []).append(g)

    def way_to(names):
        queue, seen = [[person]], {person}
        for way in queue:
            if way[-1] in names:
                return way
            for g in holders.get(way[-1], []):
                if g not in seen:
                    seen.add(g)
                    queue.append(way + [g])
        return []

    def inside(name, wanted):
        return name in wanted or any(inside(g, wanted) for g in holders.get(name, []))

    way = way_to(file["walls"])
    if inside(person, file["walls"]):
        return {"open": False, "way": way}
    way = way_to(file["readers"])
    return {"open": bool(way), "way": way}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = []
        for a in c["asks"]:
            groups = {g: list(members) for g, members in c["groups"].items()}
            out.append(explain(a["person"], {"readers": a["readers"], "walls": a["walls"]}, groups))
        print(json.dumps(out, sort_keys=True))


main()
