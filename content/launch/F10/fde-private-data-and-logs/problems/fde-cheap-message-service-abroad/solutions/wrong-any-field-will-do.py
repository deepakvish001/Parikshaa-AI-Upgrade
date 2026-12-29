import json


def pick_service(fields, services, kinds, allowed, home):
    rules = [allowed[kinds[f]] if f in kinds else [home] for f in fields]
    best, why_not = None, {}
    for service in services:
        places = set()
        for part in ("stores", "backups", "support"):
            places |= set(service.get(part, ["?"]))
        bad = {p for p in places if all(p not in rule and "*" not in rule for rule in rules)}
        if bad:
            why_not[service["name"]] = sorted(bad)
        elif best is None or service["price"] < best["price"]:
            best = service
    return {"service": best["name"] if best else None, "why_not": why_not}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = pick_service(c["fields"], c["services"], c["kinds"], c["allowed"], c["home"])
        print(json.dumps(out, sort_keys=True))


main()
