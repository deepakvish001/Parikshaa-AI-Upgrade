import json


def changes(saved, tonight):
    out = []
    for record in tonight:
        old = saved.get(record["code"], {})
        new = {}
        for field in {**old, **record}:
            value = record.get(field)
            if field == "code":
                continue
            before = old.get(field)
            if field == "skills" and value is not None and before is not None:
                if sorted(value) != sorted(before):
                    new[field] = value
            elif value != before:
                new[field] = value
        if new:
            out.append({"code": record["code"], "set": new})
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(changes(case["saved"], case["tonight"]), sort_keys=True))


main()
