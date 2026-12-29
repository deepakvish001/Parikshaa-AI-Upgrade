import json
import re


def shape_of(v):
    v = re.sub(r"[^\x00-\x7f]", "\x00", v)
    v = re.sub(r"[a-z]", "\x01", v)
    v = re.sub(r"[A-Z]", "A", v)
    v = re.sub(r"[0-9]", "9", v)
    return v.replace("\x01", "a").replace("\x00", "*")


for _ in range(int(input())):
    case = json.loads(input())
    kept, spaced = [], 0
    for i in range(len(case["cells"])):
        c = case["cells"][i]
        text = "" if c is None else "%s" % c
        value = text.strip(" ")
        if value == "" or value.lower() in case["empty_words"]:
            continue
        kept.append((case["first_row"] + i, value, shape_of(value)))
        if value != text:
            spaced += 1
    shapes = []
    for s in {k[2] for k in kept}:
        same = [k[1] for k in kept if k[2] == s]
        shapes.append([s, len(same), same[0]])
    shapes.sort()
    shapes.sort(key=lambda x: x[1], reverse=True)
    rare = [x[0] for x in shapes if x[1] / len(kept) < case["rare"] / 100 and x[1] * 100 != case["rare"] * len(kept)]
    print(json.dumps({"filled": len(kept), "empty": len(case["cells"]) - len(kept), "different": len({k[1] for k in kept}),
                      "spaced": spaced, "shapes": shapes, "look": [k[0] for k in kept if k[2] in rare]}, sort_keys=True))
