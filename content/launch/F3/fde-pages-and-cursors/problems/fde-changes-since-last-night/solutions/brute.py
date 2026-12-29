import json

for _ in range(int(input())):
    case = json.loads(input())
    old, table = case["mark"], []
    for thing in case["objects"]:
        pair = (thing["updated_at"], thing["no"])
        if pair[0] > old["time"] or (pair[0] == old["time"] and pair[1] not in old["nos"]):
            table.append(pair)
    table.sort()
    latest = max([old["time"]] + [at for at, _ in table])
    nos = [no for at, no in table if at == latest]
    if latest == old["time"]:
        nos += old["nos"]
    print(json.dumps({"changed": [no for _, no in table], "mark": {"time": latest, "nos": sorted(nos)}}, sort_keys=True))
