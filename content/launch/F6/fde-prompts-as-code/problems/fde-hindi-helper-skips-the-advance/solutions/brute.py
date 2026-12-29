import json


def inside(text, opening, closing, letters):
    found = []
    for piece in text.split(opening)[1:]:
        name, bracket, _ = piece.partition(closing)
        if bracket and name and all(c in letters for c in name) and name not in found:
            found.append(name)
    return sorted(found)


def report(english, hindi):
    small = "abcdefghijklmnopqrstuvwxyz_"
    big = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    out = []
    for e in english:
        twins = [h for h in hindi if h["id"] == e["id"] and h["text"].split()]
        if not twins:
            out.append(e["id"] + ": missing")
            continue
        h = twins[0]
        checks = [("old", h["of"] != e["version"]),
                  ("places", inside(e["text"], "{", "}", small) != inside(h["text"], "{", "}", small)),
                  ("signs", inside(e["text"], "[", "]", big) != inside(h["text"], "[", "]", big))]
        out += [e["id"] + ": " + word for word, bad in checks if bad]
    return out + [h["id"] + ": extra" for h in hindi if all(e["id"] != h["id"] for e in english)]


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(report(case["english"], case["hindi"])))
