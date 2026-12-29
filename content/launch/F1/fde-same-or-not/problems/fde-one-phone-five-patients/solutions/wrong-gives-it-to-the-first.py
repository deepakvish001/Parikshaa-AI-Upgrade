import json


def people_here(records):
    names = {}
    for r in records:
        name = " ".join(r["name"].split()).lower()
        names.setdefault(name, {}).setdefault(r["born"], []).append(r["id"])
    people, ask = [], []
    for years in names.values():
        unknown = years.pop(None, [])
        if not years:
            people.append(unknown)
        elif len(years) == 1:
            people.append(next(iter(years.values())) + unknown)
        else:
            first = next(iter(years.values()))
            first.extend(unknown)
            people.extend(years.values())
    return {"people": people, "ask": ask}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = people_here(case["records"])
        print(json.dumps({"ask": sorted(got["ask"]), "people": sorted(sorted(p) for p in got["people"])}, sort_keys=True))


main()
