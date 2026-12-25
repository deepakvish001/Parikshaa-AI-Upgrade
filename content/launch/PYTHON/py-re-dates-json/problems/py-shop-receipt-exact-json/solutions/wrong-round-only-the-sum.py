import sys
import json
from decimal import Decimal, ROUND_HALF_UP


def receipt(text):
    order = json.loads(text, parse_float=Decimal)
    cent = Decimal("0.01")
    lines = {}
    count = 0
    for item in order["items"]:
        amount = item["price"] * Decimal(item["qty"])
        lines[item["name"]] = lines.get(item["name"], Decimal(0)) + amount
        count += item["qty"]
    sub = sum(lines.values(), Decimal(0)).quantize(cent, ROUND_HALF_UP)
    lines = {k: v.quantize(cent, ROUND_HALF_UP) for k, v in lines.items()}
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
