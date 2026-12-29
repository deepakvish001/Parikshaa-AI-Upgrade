import json


def missing_parents(schools, sections, children, known):
    schools, missing = set(schools), {}

    def ask(what, value, side, row):
        entry = missing.setdefault((what, value), {"sections": [], "children": []})
        entry[side].append(row)

    there = set()
    for s in sections:
        if s["school"] in schools:
            there.add((s["school"], s["section"]))
        else:
            ask("school", s["school"], "sections", s["row"])
    going = []
    for c in children:
        if c["school"] not in schools:
            ask("school", c["school"], "children", c["row"])
            if (c["school"], c["section"]) not in {(s["school"], s["section"]) for s in sections}:
                ask("section", f"{c['school']}/{c['section']}", "children", c["row"])
        elif (c["school"], c["section"]) not in there:
            ask("section", f"{c['school']}/{c['section']}", "children", c["row"])
        else:
            going.append(c)
    present = set(known) | {c["id"] for c in going}
    for c in going:
        if c["sibling"] is not None and c["sibling"] not in present:
            ask("child", c["sibling"], "children", c["row"])
    order = ["school", "section", "child"]
    return {
        "load": [c["row"] for c in going],
        "missing": [{"what": k[0], "value": k[1], **missing[k]} for k in sorted(missing, key=lambda k: (order.index(k[0]), k[1]))],
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(missing_parents(case["schools"], case["sections"], case["children"], case["known"]), sort_keys=True))


main()
