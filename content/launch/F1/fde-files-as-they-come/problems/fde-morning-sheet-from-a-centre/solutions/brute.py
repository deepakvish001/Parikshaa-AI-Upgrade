import json


def rows_of(text):
    table = [[cell.strip() for cell in line.split(",")] for line in text.split("\n")]
    first = [row[0] for row in table]
    if "Member" not in first:
        return []
    top = first.index("Member")
    names = table[top]
    below = table[top + 1:]
    if "Total" in first[top + 1:]:
        below = below[:first[top + 1:].index("Total")]
    out = []
    for row in below:
        if "".join(row) != "":
            row = row + [""] * (len(names) - len(row))
            out.append({names[i]: row[i] for i in range(len(names))})
    return out


for _ in range(int(input())):
    print(json.dumps(rows_of(json.loads(input())["text"]), sort_keys=True))
