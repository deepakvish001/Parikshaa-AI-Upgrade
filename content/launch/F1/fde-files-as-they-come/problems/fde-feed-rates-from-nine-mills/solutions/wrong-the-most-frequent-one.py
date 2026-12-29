import json


def read_rates(text):
    lines = [line for line in text.split("\n") if line.strip()]
    best, most = None, 1
    for mark in [",", ";", "\t", "|"]:
        if text.count(mark) + 1 > most:
            best, most = mark, text.count(mark) + 1
    if best is None:
        return None, []
    return best, [[cell.strip() for cell in line.split(best)] for line in lines]


def main():
    words = {",": "comma", ";": "semicolon", "\t": "tab", "|": "bar", None: None}
    for _ in range(int(input())):
        separator, rows = read_rates(json.loads(input())["text"])
        print(json.dumps({"separator": words.get(separator, separator), "rows": rows}, sort_keys=True))


main()
