import json
import re

PLACE = re.compile(r"\{[a-z_]+\}")
SIGN = re.compile(r"\[[A-Z]+\]")


def compare(english, hindi):
    twins = {part["id"]: part for part in hindi}
    lines = []
    for part in english:
        twin = twins.get(part["id"])
        if twin is None or not twin["text"].strip():
            lines.append(f"{part['id']}: missing")
            continue
        if twin["of"] != part["version"]:
            lines.append(f"{part['id']}: old")
            continue
        for word, pattern in (("places", PLACE), ("signs", SIGN)):
            if set(pattern.findall(part["text"])) != set(pattern.findall(twin["text"])):
                lines.append(f"{part['id']}: {word}")
    known = {part["id"] for part in english}
    lines += [f"{part['id']}: extra" for part in hindi if part["id"] not in known]
    return lines


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare(case["english"], case["hindi"])))


main()
