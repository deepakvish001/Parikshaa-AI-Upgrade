import json


def wants_delivery(cell):
    # TODO: True, False, or None when the shop must be asked
    return bool(cell)


def main():
    for _ in range(int(input())):
        sheet = json.loads(input())
        print(json.dumps({"wants": [wants_delivery(cell) for cell in sheet["cells"]]}, sort_keys=True))


main()
