import json


def whole(text):
    """The number, when text is made of the digits 0 to 9 only; otherwise None."""
    return int(text) if text and all(c in "0123456789" for c in text) else None


def row_faults(row):
    # TODO: name every fault of the row, in the table's order
    return []


def main():
    for _ in range(int(input())):
        print(json.dumps([row_faults(row) for row in json.loads(input())], sort_keys=True))


main()
