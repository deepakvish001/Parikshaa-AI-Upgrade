import json


def fix_code(cell, width):
    text = str(cell).strip()
    if text.endswith(".0") and text[:-2].isdigit():
        text = text[:-2]
    if text.isdigit():
        text = ("0" * width + text)[-width:]
    return text


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps({"codes": [fix_code(cell, case["width"]) for cell in case["cells"]]}, sort_keys=True))


main()
