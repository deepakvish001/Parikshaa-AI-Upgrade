import json
import re

GONE = object()


def fix(key, v):
    if isinstance(v, str):
        if v == "NA":
            return GONE
        if key.endswith("At") and re.fullmatch(r"[0-9]{2}:[0-9]{2}", v):
            return str(int(v[:2]) * 60 + int(v[3:]))
        return json.dumps(v)
    if isinstance(v, list):
        items = [fix(str(i), x) for i, x in enumerate(v)]
        return "[" + ",".join(x for x in items if x is not GONE) + "]"
    if isinstance(v, dict):
        kept = {}
        for k, x in v.items():
            y = fix(k, x)
            if y is not GONE:
                kept[k] = y
        if "ward" in kept and "bed" in kept:
            return "Bed(" + kept["ward"] + "," + kept["bed"] + ")"
        return "{" + ",".join(k + ":" + x for k, x in kept.items()) + "}"
    return json.dumps(v)


def main():
    for _ in range(int(input())):
        r = fix("", json.loads(input()))
        print("nothing" if r is GONE else r)


main()
