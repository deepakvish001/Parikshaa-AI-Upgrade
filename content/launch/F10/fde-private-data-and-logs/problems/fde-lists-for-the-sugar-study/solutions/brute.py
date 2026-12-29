import hashlib
import hmac
import json
import re


def cleaned(row):
    card = re.sub("[^A-Za-z0-9]", "", row.get("card") or "").upper()
    digits = re.sub("[^0-9]", "", row.get("phone") or "")
    phone = digits[len(digits) - 10:] if len(digits) >= 10 else ""
    name = re.sub(r"\s+", " ", (row.get("name") or "").strip()).lower()
    return card, phone, name


for _ in range(int(input())):
    case = json.loads(input())
    people = [cleaned(r) for r in case["rows"]]
    out = []
    for row, (card, phone, name) in zip(case["rows"], people):
        text = None
        if not card and phone and name:
            text = "|pair|" + phone + "|" + name
            others = []
            for c, p, m in people:
                if c and (p, m) == (phone, name) and c not in others:
                    others.append(c)
            if len(others) == 1:
                card = others[0]
        if card:
            text = "|card|" + card
        who = None
        if text:
            who = hmac.new(case["word"].encode(), (case["study"] + text).encode(), hashlib.sha256).hexdigest()[:12]
        out.append({"who": who, "month": row["month"], "test": row["test"], "value": row["value"]})
    print(json.dumps(out, sort_keys=True))
