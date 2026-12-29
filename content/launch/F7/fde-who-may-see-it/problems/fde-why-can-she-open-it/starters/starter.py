import json


def explain(person, file, groups):
    # TODO: walls first, then readers
    return {"open": person in file["readers"], "way": []}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = []
        for a in c["asks"]:
            groups = {g: list(members) for g, members in c["groups"].items()}
            out.append(explain(a["person"], {"readers": a["readers"], "walls": a["walls"]}, groups))
        print(json.dumps(out, sort_keys=True))


main()
