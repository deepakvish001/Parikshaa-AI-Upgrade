import json


def warmest_rows(messages, size, wait, ahead):
    newest, table = -1, {}
    late, clock = [], []
    for m in messages:
        newest = max(newest, m["made"])
        if m["made"] > m["at"] + ahead:
            clock.append(m["id"])
            continue
        newest = max(newest, m["made"])
        start = m["made"] // size * size
        if newest >= start + size + wait:
            late.append(m["id"])
        elif start in table:
            row = table[start]
            row["count"] += 1
            row["warmest"] = max(row["warmest"], m["temp"])
        else:
            table[start] = {"start": start, "count": 1, "warmest": m["temp"]}
    rows, still_open = [], []
    for start in sorted(table):
        if newest >= start + size + wait:
            rows.append(table[start])
        else:
            still_open.append(start)
    return {"rows": rows, "open": still_open, "late": late, "clock": clock}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answer = warmest_rows(case["messages"], case["size"], case["wait"], case["ahead"])
        print(json.dumps(answer, sort_keys=True))


main()
