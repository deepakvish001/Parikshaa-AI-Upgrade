import json


def cut_page(lines, size):
    groups = []                       # [head, rows]: a line is a head without rows
    for line in lines:
        if not line.startswith("|"):
            groups.append([[line], []])
        elif groups and (groups[-1][1] or groups[-1][0][-1].startswith("|")):
            groups[-1][1].append(line)
        elif groups and groups[-1][0][0].startswith("Table "):
            groups[-1][0].append(line)
        else:
            groups.append([[line], []])

    parts, room = [], 0
    for head, rows in groups:
        need = sum(map(len, head)) + sum(map(len, rows))
        if parts and need <= room:
            parts[-1] += head + rows
            room -= need
        elif need <= size or not rows:
            parts.append(head + rows)
            room = size - need
        else:
            for k, row in enumerate(rows):
                if k == 0 or len(row) > room:
                    parts.append(list(head) if k == 0 else [])
                    room = size - sum(map(len, parts[-1]))
                parts[-1].append(row)
                room -= len(row)
    return parts


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cut_page(case["lines"], case["size"]), sort_keys=True))


main()
