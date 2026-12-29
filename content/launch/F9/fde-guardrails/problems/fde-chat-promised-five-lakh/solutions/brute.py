import json

MONEY = {"lakh": 5, "lakhs": 5, "crore": 7, "crores": 7}
TIME = {"hour": 1, "hours": 1, "day": 24, "days": 24, "week": 168, "weeks": 168}


def number(w):
    k = 0
    while k < len(w) and (w[k] in "0123456789," or (w[k] == "." and w[k + 1:k + 2].isdigit())):
        k += 1
    return w[:k].replace(",", ""), w[k:]


def unit(w):
    k = 0
    while k < len(w) and w[k].isalpha():
        k += 1
    return w[:k]


def claims(sentence):
    ws, k = sentence.split(" "), 0
    while k < len(ws):
        w = ws[k].lstrip("(\"")
        text = None
        if w in ("Rs", "Rs.", "\u20b9") and k + 1 < len(ws):
            k += 1
            text = ws[k]
        elif w[:1] == "\u20b9":
            text = w[1:]
        elif w[:3] == "Rs." and w[3:4].isdigit():
            text = w[3:]
        elif w[:2] == "Rs" and w[2:3].isdigit():
            text = w[2:]
        follow = unit(ws[k + 1]) if k + 1 < len(ws) else ""
        if text is not None:
            num, rest = number(text)
            if num:
                zeros = MONEY[follow] if follow in MONEY and rest == "" and not text.endswith(",") else 0
                whole, _, part = num.partition(".")
                yield "rupees", int(whole + part.ljust(zeros, "0"))
        elif w.isdigit() and follow in TIME:
            yield "hours", int(w) * TIME[follow]
        k += 1


for _ in range(int(input())):
    c = json.loads(input())
    s, start, out = c["reply"], 0, []
    for i, ch in enumerate(s):
        last = i + 1 == len(s)
        if last or (ch in ".?!" and s[i + 1] == " " and not (ch == "." and s[max(0, i - 2):i] == "Rs")):
            if ch != "?":
                body = s[start:i] if ch in ".!" else s[start:i + 1]
                out += [{k: v} for k, v in claims(body) if v not in c["facts"][k]]
            start = i + 2
    print(json.dumps(out))
