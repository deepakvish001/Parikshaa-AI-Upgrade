import json


def read_register(text):
    text += "\n"
    records, cells, cell = [], [], ""
    line = start = 1
    i = 0
    while i < len(text):
        ch = text[i]
        if ch == '"' and cell == "":
            opened = start
            i += 1
            while text[i] != '"' or text[i + 1] == '"':
                if text[i] == "\n":
                    line += 1
                cell += text[i]
                i += 2 if text[i] == '"' else 1
                if i >= len(text):
                    return records, opened
        elif ch == ",":
            cells.append(cell)
            cell = ""
        elif ch == "\n":
            if cells:
                records.append((start, cells + [cell]))
            cells, cell = [], ""
            line += 1
            start = line
        elif ch != "\r":
            cell += ch
        i += 1
    return records, None


def main():
    for _ in range(int(input())):
        records, open_line = read_register(json.loads(input())["text"])
        records = [[line, list(cells)] for line, cells in records]
        print(json.dumps({"records": records, "open_line": open_line}, sort_keys=True))


main()
