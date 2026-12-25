import sys
import json
from decimal import Decimal, ROUND_HALF_UP


def receipt(text):
    order = json.loads(text, parse_float=lambda s: Decimal(float(s)))
    cent = Decimal("0.01")
    lines = {}
    count = 0
    for item in order["items"]:
        amount = (item["price"] * Decimal(item["qty"])).quantize(cent, ROUND_HALF_UP)
        lines[item["name"]] = lines.get(item["name"], Decimal("0.00")) + amount
        count += item["qty"]
    sub = sum(lines.values(), Decimal("0.00"))
    tax = (sub * order["tax"] / 100).quantize(cent, ROUND_HALF_UP)
    out = {
        "total": str(sub + tax),
        "tax": str(tax),
        "sub": str(sub),
        "count": count,
        "lines": {name: str(value) for name, value in lines.items()},
    }
    return json.dumps(out, sort_keys=True, separators=(",", ":"))


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        print(receipt(lines[i]))


main()
