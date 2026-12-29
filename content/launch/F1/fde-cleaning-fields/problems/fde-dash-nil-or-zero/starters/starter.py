import json


def clean_row(row, kinds):
    # TODO: None only where the value is really missing
    return {column: row.get(column) or None for column in kinds}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(clean_row(case["row"], case["kinds"]), sort_keys=True, ensure_ascii=False))


main()
