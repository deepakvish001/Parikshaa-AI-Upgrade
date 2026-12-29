import json


def long(part):
    return len("".join(part))


for _ in range(int(input())):
    case = json.loads(input())
    lines, size, parts = case["lines"], case["size"], []
    at = 0
    while at < len(lines):
        first = at + 1 if lines[at].startswith("Table ") and at + 1 < len(lines) and lines[at + 1][0] == "|" else at
        end = first
        while end < len(lines) and lines[end][0] == "|":
            end += 1
        if end == first:
            end = at + 1
            block = [lines[at]]
        else:
            block = lines[at:end]
        if parts and long(parts[-1] + block) <= size:
            parts[-1] = parts[-1] + block
        elif long(block) <= size or len(block) == 1:
            parts.append(block)
        else:
            head, rows = lines[at:first + 1], lines[first + 1:end]
            while rows:
                take = len(rows)
                while take > 1 and long(head + rows[:take]) > size:
                    take -= 1
                parts.append(head + rows[:take])
                rows = rows[take:]
        at = end
    print(json.dumps(parts, sort_keys=True))
