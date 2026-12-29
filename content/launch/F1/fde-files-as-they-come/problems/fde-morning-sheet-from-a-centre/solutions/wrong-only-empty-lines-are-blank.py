import json


def read_sheet(text):
    header, rows = None, []
    for line in text.split("\n"):
        cells = [cell.strip() for cell in line.split(",")]
        if header is None:
            if cells[0] == "Member":
                header = cells
            continue
        if cells[0] == "Total":
            break
        if line.strip() == "":
            continue
        cells += [""] * (len(header) - len(cells))
        rows.append(dict(zip(header, cells)))
    return rows


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_sheet(case["text"]), sort_keys=True))


main()
