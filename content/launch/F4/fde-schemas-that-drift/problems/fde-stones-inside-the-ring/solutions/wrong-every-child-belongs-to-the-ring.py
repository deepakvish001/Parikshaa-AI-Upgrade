import json


def to_tables(name, records):
    lists = set()

    def scan(place, value):
        if isinstance(value, list):
            lists.add(place)
            for item in value:
                scan(place, item)
        elif isinstance(value, dict):
            for key, inner in value.items():
                scan(place + "." + key, inner)

    tables = {}

    def add_row(table, key, parent, item):
        row = {"_id": key, "_parent": parent}
        tables.setdefault(table, []).append(row)
        fill(table, "", row, item if isinstance(item, dict) else {"value": item})

    def fill(table, prefix, row, fields):
        for field, value in fields.items():
            column = prefix + field
            place = table + "." + column
            if value is None or value == {}:
                continue
            if place in lists:
                items = value if isinstance(value, list) else [value]
                for i, item in enumerate(items, 1):
                    add_row(place, row["_id"] + "/" + str(i), row["_id"].split("/")[0], item)
            elif isinstance(value, dict):
                fill(table, column + ".", row, value)
            else:
                row[column] = value

    for record in records:
        scan(name, record)
    for record in records:
        add_row(name, record["id"], None, record)
    for rows in tables.values():
        columns = {c for row in rows for c in row}
        for row in rows:
            for c in columns:
                row.setdefault(c, None)
    return tables


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(to_tables(case["name"], case["records"]), sort_keys=True))


main()
