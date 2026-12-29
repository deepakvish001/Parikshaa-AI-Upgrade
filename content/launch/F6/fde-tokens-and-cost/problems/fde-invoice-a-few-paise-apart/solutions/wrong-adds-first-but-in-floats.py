import json
from decimal import Decimal, ROUND_HALF_UP


PAISA = Decimal("0.01")


def to_paisa(x):
    return x.quantize(PAISA, rounding=ROUND_HALF_UP)


def invoice(rows, tax):
    tokens = {}
    for r in rows:
        key = (r["model"], r["kind"], r["price"])
        tokens[key] = tokens.get(key, 0) + r["tokens"]
    out, subtotal = [], Decimal("0.00")
    for (model, kind, price), n in tokens.items():
        amount = Decimal("%.2f" % round(n / 1000 * float(price), 2))
        subtotal += amount
        out.append({"model": model, "kind": kind, "price": price, "tokens": n, "amount": str(amount)})
    extra = to_paisa(subtotal * Decimal(tax) / 100)
    return {"lines": out, "tax": str(extra), "total": str(subtotal + extra)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(invoice(case["rows"], case["tax"]), sort_keys=True))


main()
