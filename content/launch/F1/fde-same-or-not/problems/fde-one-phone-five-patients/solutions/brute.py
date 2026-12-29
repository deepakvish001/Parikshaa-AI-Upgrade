import json
import re


def plain(name):
    return re.sub(" +", " ", name.strip(" ")).lower()


for _ in range(int(input())):
    records = json.loads(input())["records"]
    ask, person = [], []
    for r in records:
        years = []
        for other in records:
            if plain(other["name"]) == plain(r["name"]) and other["born"] is not None and other["born"] not in years:
                years.append(other["born"])
        if r["born"] is not None:
            person.append((plain(r["name"]), r["born"], r["id"]))
        elif len(years) > 1:
            ask.append(r["id"])
        else:
            person.append((plain(r["name"]), years[0] if years else 0, r["id"]))
    people = []
    for label in {(a, b) for a, b, _ in person}:
        people.append(sorted(i for a, b, i in person if (a, b) == label))
    print(json.dumps({"ask": sorted(ask), "people": sorted(people)}, sort_keys=True))
