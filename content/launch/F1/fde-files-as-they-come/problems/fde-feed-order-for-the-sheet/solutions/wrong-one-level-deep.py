import json


def flatten(orders, each):
    def put(row, name, value):
        if isinstance(value, dict) and name.count(".") == 0:
            for key, inner in value.items():
                put(row, name + "." + key if name else key, inner)
        elif isinstance(value, list):
            row[name] = "; ".join(value)
        else:
            row[name] = value

    table = []
    for order in orders:
        common = {}
        put(common, "", {key: value for key, value in order.items() if key != each})
        for item in order.get(each) or [{}]:
            row = dict(common)
            put(row, each, item)
            table.append(row)
    columns = sorted({name for row in table for name in row})
    return columns, [[row.get(name) for name in columns] for row in table]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        columns, rows = flatten(case["orders"], case["each"])
        print(json.dumps({"columns": columns, "rows": rows}, sort_keys=True))


main()
