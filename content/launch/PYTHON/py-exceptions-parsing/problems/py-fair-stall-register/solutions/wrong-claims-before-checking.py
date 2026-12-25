import sys


def number(text, least, reason):
    try:
        value = int(text)
    except ValueError:
        raise ValueError(reason) from None
    if value < least:
        raise ValueError(reason)
    return value


def read_row(row, seen):
    fields = [x.strip() for x in row.split(",")]
    if len(fields) != 4:
        raise ValueError("wrong field count")
    for name, x in zip(("stall", "owner", "items", "price"), fields):
        if not x:
            raise ValueError("empty " + name)
    if fields[0] in seen:
        raise ValueError("repeated stall")
    seen.add(fields[0])
    items = number(fields[2], 0, "bad items")
    price = number(fields[3], 1, "bad price")
    return items * price


def load_register(rows):
    total = 0
    problems = []
    seen = set()
    for k, row in enumerate(rows, 1):
        if not row.strip():
            continue
        try:
            total += read_row(row, seen)
        except ValueError as e:
            problems.append((k, str(e)))
    return total, problems


def main():
    lines = sys.stdin.read().split("\n")
    rows = lines[1:int(lines[0]) + 1]
    total, problems = load_register(rows)
    for k, reason in problems:
        print(f"row {k}: {reason}")
    print("total", total)


main()
