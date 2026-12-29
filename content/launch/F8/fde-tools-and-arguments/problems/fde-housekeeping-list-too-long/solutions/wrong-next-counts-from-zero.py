import sys
import json


def size(value):
    """How many characters the value has as JSON."""
    return len(json.dumps(value, ensure_ascii=False))


def fit_rows(rows, start, limit):
    def reply(part, count):
        end = start + count
        return {"rows": part, "total": len(rows), "next": count if end < len(rows) else None}

    def short(value):
        if isinstance(value, str) and len(value) > 40:
            return value[:39] + "…"
        return value

    part, used = [], 0
    for row in rows[start:]:
        row = {name: short(value) for name, value in row.items()}
        more = size(row) + (2 if part else 0)
        if size(reply([], len(part) + 1)) + used + more > limit:
            break
        part.append(row)
        used += more
    if not part and start < len(rows):
        return reply([{"id": rows[start]["id"], "cut": True}], 1)
    return reply(part, len(part))


def main():
    for _ in range(int(input())):
        text = input()
        case = json.loads(text)
        reply = fit_rows(case["rows"], case["start"], case["limit"])
        if case["rows"] != json.loads(text)["rows"]:
            sys.exit("the rows that were given to you have changed")
        print(json.dumps(reply, sort_keys=True))


main()
