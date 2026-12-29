import json


def read_rates(text):
    lines = [line for line in text.split("\n") if line.strip()]
    best, most = None, 1
    for mark in [",", ";", "\t", "|"]:
        sizes = {len(line.split(mark)) for line in lines}
        if len(sizes) == 1 and max(sizes) > most:
            best, most = mark, max(sizes)
            break
    if best is None:
        return None, []
    return best, [[cell.strip() for cell in line.split(best)] for line in lines]


def main():
    words = {",": "comma", ";": "semicolon", "\t": "tab", "|": "bar", None: None}
    for _ in range(int(input())):
        separator, rows = read_rates(json.loads(input())["text"])
        print(json.dumps({"separator": words.get(separator, separator), "rows": rows}, sort_keys=True))


main()
