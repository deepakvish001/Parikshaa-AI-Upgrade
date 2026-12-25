import json

UNDEF = ("undefined",)


def canon(x):
    if isinstance(x, dict):
        return "{" + ",".join(json.dumps(k) + ":" + canon(x[k]) for k in sorted(x) if k[0] != "_") + "}"
    if isinstance(x, list):
        return "[" + ",".join(canon(v) for v in x) + "]"
    if x == "?":
        return "U"
    return json.dumps(x)


for _ in range(int(input())):
    a = json.loads(input())
    b = json.loads(input())
    print("same" if canon(a) == canon(b) else "different")
