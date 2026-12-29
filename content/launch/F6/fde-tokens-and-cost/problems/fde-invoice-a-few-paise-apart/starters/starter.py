import json
from decimal import Decimal, ROUND_HALF_UP


def invoice(rows, tax):
    lines, total = {}, 0.0
    for r in rows:
        key = (r["model"], r["kind"], r["price"])
        amount = round(r["tokens"] / 1000 * float(r["price"]), 2)
        line = lines.setdefault(key, {"tokens": 0, "amount": 0.0})
        line["tokens"] += r["tokens"]
        line["amount"] += amount
        total += amount
    extra = round(total * float(tax) / 100, 2)
    out = []
    for (model, kind, price), line in lines.items():
        out.append({"model": model, "kind": kind, "price": price,
                    "tokens": line["tokens"], "amount": "%.2f" % line["amount"]})
    return {"lines": out, "tax": "%.2f" % extra, "total": "%.2f" % (total + extra)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(invoice(case["rows"], case["tax"]), sort_keys=True))


main()
