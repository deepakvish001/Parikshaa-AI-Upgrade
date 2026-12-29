import json


def apply_update(ours, update):
    record, changed, ask = dict(ours), [], []
    for name, value in update.items():
        if value is None:
            if name in record:
                del record[name]
                changed.append(name)
        elif not value or (isinstance(value, str) and value.strip() == ""):
            if name in record:
                ask.append(name)
        elif name not in record or record[name] != value:
            record[name] = value
            changed.append(name)
    return {"record": record, "changed": changed, "ask": ask}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        result = apply_update(case["ours"], case["update"])
        result = {"record": result["record"], "changed": sorted(result["changed"]), "ask": sorted(result["ask"])}
        print(json.dumps(result, sort_keys=True))


main()
