import json


def verdict(code, site, before, held, night, few, percent):
    if code in night["list"]:
        return "stays"
    said_yes = held.get(site, []) if site in night["approved"] else []
    if code in said_yes:
        return "goes"
    others = [c for c, s in before.items() if s == site and c not in night["list"] and c not in said_yes]
    all_here = sum(1 for s in before.values() if s == site)
    limit = max(few, percent * all_here // 100)
    return "goes" if len(others) <= limit else "waits"


for _ in range(int(input())):
    c = json.loads(input())
    book, held, out = c["workers"], {}, []
    for night in c["nights"]:
        said = {code: verdict(code, site, book, held, night, c["few"], c["percent"]) for code, site in book.items()}
        held = {}
        for code in sorted(book):
            if said[code] == "waits":
                held.setdefault(book[code], []).append(code)
        out.append({"removed": sorted(x for x in said if said[x] == "goes"), "held": held})
        book = {x: s for x, s in book.items() if said[x] != "goes"}
        for code, site in night["list"].items():
            book[code] = site
    print(json.dumps({"nights": out, "workers": book}, sort_keys=True))
