import json


def differs(old, new, fields):
    for f in fields:
        a, b = old.get(f), new.get(f)
        if type(a) is not type(b) or a != b:
            return True
    return False


for _ in range(int(input())):
    case = json.loads(input())
    seen, out = {}, []
    for rows in case["nights"]:
        out.append([r["lot"] for r in rows if r["lot"] not in seen or differs(seen[r["lot"]], r, case["fields"])])
        for r in rows:
            seen[r["lot"]] = r
    print(json.dumps(out))
