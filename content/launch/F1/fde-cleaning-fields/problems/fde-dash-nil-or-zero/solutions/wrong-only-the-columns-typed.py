import json


def clean_row(row, kinds):
    out = {}
    for column, kind in kinds.items():
        if column not in row:
            continue
        value = row[column]
        if isinstance(value, str):
            value = value.strip()
        mark = str(value).lower()
        if value is None or mark in {"", "-", "--", "na", "n/a", "null"}:
            value = None
        elif mark in {"nil", "none"}:
            value = {"answer": "none", "count": 0}.get(kind)
        elif kind == "amount" and mark in {"0", "0.0", "0.00"}:
            value = None
        out[column] = value
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(clean_row(case["row"], case["kinds"]), sort_keys=True, ensure_ascii=False))


main()
