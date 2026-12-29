import json
import string


def full(cells):
    return "".join(c for c in cells if c is not None).replace(" ", "") != ""


LETTERS = [a for a in string.ascii_uppercase] + [a + b for a in string.ascii_uppercase for b in string.ascii_uppercase]

for _ in range(int(input())):
    case = json.loads(input())
    names = []
    for record, heading in case["faults"]:
        seen, row, header = -2, case["first_row"] - 1, None
        for cells in case["rows"]:
            row += 1
            if not full(cells):
                continue
            seen += 1
            if seen == -1:
                header = cells
            if seen == record:
                break
        if heading is None:
            names.append(str(row) + ":" + str(row))
        else:
            names.append(LETTERS[case["first_col"] - 1:][header.index(heading)] + str(row))
    print(json.dumps(names))
