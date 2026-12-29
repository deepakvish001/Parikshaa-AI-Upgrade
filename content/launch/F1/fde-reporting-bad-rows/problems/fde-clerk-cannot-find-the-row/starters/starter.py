import json


def cell_names(rows, first_row, first_col, faults):
    # TODO: name each fault's cell as the sheet shows it
    return ["A1" for _ in faults]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cell_names(case["rows"], case["first_row"], case["first_col"], case["faults"])))


main()
