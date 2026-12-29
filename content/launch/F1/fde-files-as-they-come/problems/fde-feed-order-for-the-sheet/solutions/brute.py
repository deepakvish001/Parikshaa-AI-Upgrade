import json

GONE = object()


def paths(thing):
    todo, out = [((), thing)], []
    while todo:
        path, value = todo.pop()
        if isinstance(value, dict):
            todo.extend((path + (key,), value[key]) for key in value)
        else:
            out.append(path)
    return out


def get(thing, path):
    for key in path:
        if not isinstance(thing, dict) or key not in thing:
            return GONE
        thing = thing[key]
    return GONE if isinstance(thing, dict) else thing


def sheet(orders, each):
    whole = []
    for order in orders:
        items = order.get(each)
        for i in range(max(1, len(items or []))):
            one = {key: order[key] for key in order if key != each}
            if items:
                one[each] = items[i]
            whole.append(one)
    columns = sorted({".".join(path) for one in whole for path in paths(one)})
    rows = []
    for one in whole:
        row = []
        for column in columns:
            value = get(one, column.split("."))
            row.append(None if value is GONE else "; ".join(value) if isinstance(value, list) else value)
        rows.append(row)
    return columns, rows


for _ in range(int(input())):
    case = json.loads(input())
    columns, rows = sheet(case["orders"], case["each"])
    print(json.dumps({"columns": columns, "rows": rows}, sort_keys=True))
