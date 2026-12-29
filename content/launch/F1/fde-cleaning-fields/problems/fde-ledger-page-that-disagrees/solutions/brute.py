import json
from decimal import Decimal


def read(cell):
    text = cell.replace(" ", "").upper()
    for front in ("₹", "RS.", "RS"):
        text = text.replace(front, "")
    if text.endswith("/-"):
        text = text[:-2]
    text = text.replace("/-)", ")").replace("/-CR", "CR").replace("/-DR", "DR")
    marks = [text.endswith("CR"), text.startswith("("), "-" in text]
    number = "".join(ch for ch in text if ch in "0123456789.")
    value = Decimal(number or "0") * 100
    return -int(value) if any(marks) else int(value)


for _ in range(int(input())):
    page = json.loads(input())
    amounts = [read(r["amount"]) for r in page["rows"]]
    balances = [read(page["opening"])] + [read(r["balance"]) for r in page["rows"]]
    wrong = [i + 1 for i in range(len(amounts)) if balances[i + 1] - balances[i] != amounts[i]]
    print(json.dumps({"moved": sum(amounts), "wrong": wrong}, sort_keys=True))
