import json


def fix_code(cell, width):
    text = str(cell).strip()
    text = text.rstrip(".0")
    return text.zfill(width)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps({"codes": [fix_code(cell, case["width"]) for cell in case["cells"]]}, sort_keys=True))


main()
