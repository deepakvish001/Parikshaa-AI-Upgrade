import json


def stands(value, text):
    want, have = value.split(" "), text.split(" ")
    return any(have[i:i + len(want)] == want for i in range(len(have)))


for _ in range(int(input())):
    c = json.loads(input())
    newest = {p["kind"]: p for p in sorted(c["papers"], key=lambda p: p["revision"])}
    table = {}
    for field in c["ranks"]:
        for kind, p in newest.items():
            a, b = [r.get(field) for r in p["readers"]]
            a = a if a is not None and stands(a, p["text"]) else None
            b = b if b is not None and stands(b, p["text"]) else None
            if a is not None and b is not None and a != b:
                table[field, kind] = ("torn", None)
            elif a is not None or b is not None:
                table[field, kind] = ("says", a if a is not None else b)
    out = {}
    for field, rank in c["ranks"].items():
        line = [(k, table[field, k]) for k in rank if (field, k) in table]
        if not line:
            out[field] = {"value": None, "from": None, "against": []}
        elif line[0][1][0] == "torn":
            out[field] = {"value": None, "from": line[0][0], "against": []}
        else:
            out[field] = {"value": line[0][1][1], "from": line[0][0], "against": [k for k, s in line[1:] if s != line[0][1]]}
    print(json.dumps(out, sort_keys=True))
