import json


def whole(text, places):
    left, _, right = text.partition(".")
    return int(left + right + "0" * (places - len(right)))


def nearest(x, d):
    q, r = divmod(x, d)
    return q + 1 if r * 2 >= d else q


def rupees(paise):
    s = str(paise).rjust(3, "0")
    return s[:-2] + "." + s[-2:]


def invoice(rows, tax):
    names = []
    for r in rows:
        name = [r["model"], r["kind"], r["price"]]
        if name not in names:
            names.append(name)
    lines, sub = [], 0
    for m, k, p in names:
        tokens = sum(r["tokens"] for r in rows if [r["model"], r["kind"], r["price"]] == [m, k, p])
        paise = nearest(tokens * whole(p, 6), 10 ** 7)
        sub += paise
        lines.append({"model": m, "kind": k, "price": p, "tokens": tokens, "amount": rupees(paise)})
    extra = nearest(sub * whole(tax, 2), 10 ** 4)
    return {"lines": lines, "tax": rupees(extra), "total": rupees(sub + extra)}


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(invoice(case["rows"], case["tax"]), sort_keys=True))
