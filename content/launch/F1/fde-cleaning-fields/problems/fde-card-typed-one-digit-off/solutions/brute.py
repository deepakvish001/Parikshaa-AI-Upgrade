import json


def good(card):
    total = 0
    for i in range(6, -1, -1):
        total += int(card[i]) * (i + 2)
    return "0123456789X"[total % 11] == card[7]


def one(typed, known):
    card = "".join(ch for ch in typed if ch not in " -")
    if card.endswith("x"):
        card = card[:-1] + "X"
    if len(card) != 8 or any(ch not in "0123456789" for ch in card[:7]) or card[7] not in "0123456789X":
        return "ask", None
    if good(card):
        return ("known" if card in known else "new"), card
    near = set()
    for i in range(8):
        for ch in "0123456789X":
            near.add(card[:i] + ch + card[i + 1:])
        if i < 7:
            near.add(card[:i] + card[i + 1] + card[i] + card[i + 2:])
    near &= known
    return ("typo", near.pop()) if len(near) == 1 else ("ask", None)


for _ in range(int(input())):
    case = json.loads(input())
    known = set(case["known"])
    for typed in case["typed"]:
        status, card = one(typed, known)
        print(json.dumps({"status": status, "card": card}, sort_keys=True))
