import json


def read_rates(text):
    # TODO: find the separator, then cut the lines
    return None, []


def main():
    words = {",": "comma", ";": "semicolon", "\t": "tab", "|": "bar", None: None}
    for _ in range(int(input())):
        separator, rows = read_rates(json.loads(input())["text"])
        print(json.dumps({"separator": words.get(separator, separator), "rows": rows}, sort_keys=True))


main()
