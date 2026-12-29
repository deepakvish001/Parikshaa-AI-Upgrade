import json


def look(text):
    lines = [line for line in text.split("\n") if line.strip(" ") != ""]
    good = []
    for place, mark in enumerate(",;\t|"):
        counts = [sum(1 for ch in line if ch == mark) for line in lines]
        if counts and min(counts) == max(counts) and counts[0] > 0:
            good.append((-counts[0], place, mark))
    if not good:
        return None, []
    mark = sorted(good)[0][2]
    rows = []
    for line in lines:
        row, cell = [], ""
        for ch in line + mark:
            if ch == mark:
                row.append(cell.strip(" "))
                cell = ""
            else:
                cell += ch
        rows.append(row)
    return mark, rows


for _ in range(int(input())):
    mark, rows = look(json.loads(input())["text"])
    word = {",": "comma", ";": "semicolon", "\t": "tab", "|": "bar", None: None}[mark]
    print(json.dumps({"separator": word, "rows": rows}, sort_keys=True))
