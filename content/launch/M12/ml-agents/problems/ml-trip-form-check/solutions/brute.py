import sys
import json


def fault_of(box, pairs):
    found = [v for k, v in pairs if k == box["name"]]
    if not found:
        return "missing" if box["must"] else ""
    v = found[0]
    if v is None:
        kind = "nothing"
    elif v is True or v is False:
        kind = "flag"
    elif isinstance(v, str):
        kind = "text"
    elif "." in repr(v) or "e" in repr(v):
        kind = "decimal"
    else:
        kind = "whole"
    fits = {"int": ["whole"], "number": ["whole", "decimal"], "text": ["text"], "flag": ["flag"]}
    if kind not in fits[box["type"]]:
        return "type"
    if kind in ("whole", "decimal"):
        if box["low"] is not None and not v >= box["low"]:
            return "range"
        if box["high"] is not None and not v <= box["high"]:
            return "range"
    if kind == "text" and box["words"] is not None:
        if not any(w == v for w in box["words"]):
            return "word"
    return ""


def main():
    rows = sys.stdin.read().split("\n")
    for c in range(int(rows[0])):
        form = json.loads(rows[1 + 2 * c])
        pairs = list(json.loads(rows[2 + 2 * c]).items())
        out = []
        for box in form:
            f = fault_of(box, pairs)
            if f:
                out.append(box["name"] + " " + f)
        for k, _ in pairs:
            if all(box["name"] != k for box in form):
                out.append(k + " unknown")
        print(len(out))
        for x in out:
            print(x)


main()
