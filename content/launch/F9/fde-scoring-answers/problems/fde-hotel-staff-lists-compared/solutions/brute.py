import json


def bag(a, b):
    left = list(b)
    for x in a:
        if x not in left:
            return False
        left.remove(x)
    return not left


def same(kind, a, b):
    if kind == "bag":
        return bag(a, b)
    if kind == "set":
        return all(x in b for x in a) and all(x in a for x in b)
    return len(a) == len(b) and all(a[i] == b[i] for i in range(len(a)))


for _ in range(int(input())):
    case = json.loads(input())
    out = {}
    for name, kind in case["kinds"].items():
        out[name] = []
        for r in case["resumes"]:
            a, b = r["key"].get(name), r["read"].get(name)
            if not same(kind, [] if a is None else a, [] if b is None else b):
                out[name].append(r["id"])
    print(json.dumps(out, sort_keys=True))
