import json


def wants_delivery(cell):
    if not cell:
        return None
    word = str(cell).strip().lower()
    if word in {"yes", "y", "true", "1", "haan", "ha"}:
        return True
    if word in {"no", "n", "false", "0", "nahi", "nahin"}:
        return False
    return None


def main():
    for _ in range(int(input())):
        sheet = json.loads(input())
        print(json.dumps({"wants": [wants_delivery(cell) for cell in sheet["cells"]]}, sort_keys=True))


main()
