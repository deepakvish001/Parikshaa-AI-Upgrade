import json


def same(a, b, *fields):
    return all(a[f] is not None and b[f] is not None and a[f] == b[f] for f in fields)


def look(p, rows, steps, narrowed):
    if not steps:
        return ("ask", [r["id"] for r in rows]) if narrowed else ("new", [])
    name, fields = steps[0]
    fits = [r for r in rows if same(p, r, *fields)]
    if len(fits) == 1:
        return name, [fits[0]["id"]]
    if fits:
        return look(p, fits, steps[1:], True)
    return look(p, rows, steps[1:], narrowed)


STEPS = [("phone", ["phone"]), ("email", ["email"]), ("name and city", ["name", "city"])]
for _ in range(int(input())):
    case = json.loads(input())
    for p in case["patients"]:
        how, ids = look(p, case["shop"], STEPS, False)
        print(json.dumps({"patient": p["id"], "how": how, "ids": ids}, sort_keys=True))
