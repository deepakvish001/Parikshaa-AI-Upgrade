import json


def read_register(text):
    # TODO: read the records and the line on which each begins
    return [], None


def main():
    for _ in range(int(input())):
        records, open_line = read_register(json.loads(input())["text"])
        records = [[line, list(cells)] for line, cells in records]
        print(json.dumps({"records": records, "open_line": open_line}, sort_keys=True))


main()
