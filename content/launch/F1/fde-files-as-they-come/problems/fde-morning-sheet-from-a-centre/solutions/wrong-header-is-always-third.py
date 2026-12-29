import json


def read_sheet(text):
    header, rows = None, []
    for number, line in enumerate(text.split("\n"), 1):
        cells = [cell.strip() for cell in line.split(",")]
        if number <= 3:
            header = cells
            continue
        if cells[0] == "Total":
            break
        if not any(cells):
            continue
        cells += [""] * (len(header) - len(cells))
        rows.append(dict(zip(header, cells)))
    return rows


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_sheet(case["text"]), sort_keys=True))


main()
