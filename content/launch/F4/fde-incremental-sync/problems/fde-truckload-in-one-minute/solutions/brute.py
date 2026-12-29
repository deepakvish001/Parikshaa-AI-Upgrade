import json

for _ in range(int(input())):
    case = json.loads(input())
    table, history, out = {}, [], []
    for changes in case["runs"]:
        for c in changes:
            table[c["lot"]] = c
        fresh = [[c["lot"], c["changed_at"], c["bags"]] for c in table.values()]
        fresh = sorted(x for x in fresh if x[:2] not in history)
        history += [x[:2] for x in fresh]
        last = max([at for _, at in history], default="")
        out.append({"sent": fresh, "state": {"at": last, "sent": sorted(lot for lot, at in history if at == last)}})
    print(json.dumps(out, sort_keys=True))
