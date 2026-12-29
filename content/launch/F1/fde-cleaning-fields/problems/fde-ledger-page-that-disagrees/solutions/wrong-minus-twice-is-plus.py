import json
import re


def paise(cell):
    text = cell.lower().replace("/-", "")
    minus = ("-" in text) ^ ("(" in text) ^ ("cr" in text)
    m = re.search(r"([0-9][0-9,]*)(?:\.([0-9]+))?", text)
    if m is None:
        return 0
    value = int(m.group(1).replace(",", "")) * 100 + int((m.group(2) or "").ljust(2, "0"))
    return -value if minus else value


def check_page(opening, rows):
    above, moved, wrong = paise(opening), 0, []
    for number, row in enumerate(rows, 1):
        amount, printed = paise(row["amount"]), paise(row["balance"])
        moved += amount
        if above + amount != printed:
            wrong.append(number)
        above = printed
    return {"moved": moved, "wrong": wrong}


def main():
    for _ in range(int(input())):
        page = json.loads(input())
        print(json.dumps(check_page(page["opening"], page["rows"]), sort_keys=True))


main()
