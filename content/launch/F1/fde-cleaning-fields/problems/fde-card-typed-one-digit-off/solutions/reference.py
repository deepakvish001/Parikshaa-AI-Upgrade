import json
import re


def mark(digits):
    left = sum(int(d) * w for w, d in enumerate(digits, 2)) % 11
    return "X" if left == 10 else str(left)


def one_slip(a, b):
    apart = [i for i in range(8) if a[i] != b[i]]
    if len(apart) == 2:
        i, j = apart
        return j == i + 1 and a[i] == b[j] and a[j] == b[i]
    return len(apart) == 1


def check_card(typed, known):
    card = typed.replace(" ", "").replace("-", "").upper()
    if not re.fullmatch("[0-9]{7}[0-9X]", card):
        return {"status": "ask", "card": None}
    if mark(card[:7]) == card[7]:
        return {"status": "known" if card in known else "new", "card": card}
    near = [k for k in known if one_slip(card, k)]
    if len(near) == 1:
        return {"status": "typo", "card": near[0]}
    return {"status": "ask", "card": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        for typed in case["typed"]:
            print(json.dumps(check_card(typed, case["known"]), sort_keys=True))


main()
