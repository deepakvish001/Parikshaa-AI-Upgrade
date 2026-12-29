import json
import re

SHAPE = re.compile(r" *([^,]*?) *, *([^,]*?) *, *([0-9]+)(?:\.([0-9]))? *")

for _ in range(int(input())):
    c = json.loads(input())
    good, left = [], []
    for i, text in enumerate(c["lines"]):
        m = SHAPE.fullmatch(text)
        if m is None:
            left.append({"line": i + 1, "why": "unreadable"})
        elif m.group(1).upper() not in c["workers"]:
            left.append({"line": i + 1, "why": "no such worker"})
        elif m.group(2).lower() not in c["rates"]:
            left.append({"line": i + 1, "why": "no such field"})
        else:
            good.append((m.group(1).upper(), m.group(2).lower(), int(m.group(3) + (m.group(4) or "0"))))
    pay = []
    for code in sorted(c["workers"]):
        mine = [(field, w) for who, field, w in good if who == code]
        if mine:
            w = sum(x for _, x in mine)
            tenth_paise = sum(x * c["rates"][field] for field, x in mine)
            whole, rest = divmod(tenth_paise, 10)
            pay.append({"code": code, "name": c["workers"][code], "kg": "%d.%d" % divmod(w, 10), "paise": whole + (rest >= 5)})
    print(json.dumps({"pay": pay, "left_out": left}, sort_keys=True))
