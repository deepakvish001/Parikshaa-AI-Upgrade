import json


def mask(record, hide, tail):
    def walk(value, below):
        if isinstance(value, dict):
            out = dict(value) if value is record else value
            for key, inner in list(value.items()):
                low = key.lower()
                if low in hide:
                    out[key] = None if inner is None else "***"
                else:
                    out[key] = walk(inner, below or low in tail)
            return out
        if isinstance(value, list):
            return [walk(inner, below) for inner in value]
        if not below or value is None or isinstance(value, bool):
            return value
        text = str(value)
        if len(text) <= 4:
            return "*" * len(text)
        return "*" * (len(text) - 2) + text[-2:]

    return walk(record, False)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        record = case["record"]
        before = json.dumps(record)
        out = mask(record, set(case["hide"]), set(case["tail"]))
        same = json.dumps(record) == before
        print(json.dumps({"masked": out, "untouched": same}, sort_keys=True))


main()
