import json


def cell_names(rows, first_row, first_col, faults):
    filled = [(number, cells) for number, cells in enumerate(rows, first_row) if any(c and c.strip() for c in cells)]
    column = {}
    for number, heading in enumerate(filled[0][1], first_col):
        if heading and heading.strip():
            column[heading] = number
    names = []
    for record, heading in faults:
        row = filled[record + 1][0] - (filled[0][0] - first_row)
        if heading is None:
            names.append(f"{row}:{row}")
            continue
        left, letters = column[heading], ""
        while left > 0:
            left, digit = divmod(left - 1, 26)
            letters = chr(ord("A") + digit) + letters
        names.append(f"{letters}{row}")
    return names


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cell_names(case["rows"], case["first_row"], case["first_col"], case["faults"])))


main()
