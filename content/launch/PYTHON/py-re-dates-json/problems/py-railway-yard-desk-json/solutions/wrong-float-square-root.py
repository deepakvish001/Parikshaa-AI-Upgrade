import sys
import json
from fractions import Fraction
from math import comb, gcd, isqrt


def answer(query):
    q = json.loads(query)
    op = q["op"]
    out = {"op": op}
    if op == "yard":
        side = int(q["tiles"] ** 0.5)
        out["side"] = side
        out["left"] = q["tiles"] - side * side
    elif op == "stack":
        rows = (isqrt(8 * q["bags"] + 1) - 1) // 2
        out["rows"] = rows
        out["left"] = q["bags"] - rows * (rows + 1) // 2
    elif op == "floor":
        side = gcd(q["length"], q["width"])
        out["side"] = side
        out["tiles"] = (q["length"] // side) * (q["width"] // side)
    else:
        a, b, k = q["guards"], q["porters"], q["size"]
        total = comb(a + b, k)
        if total == 0:
            out["chance"] = None
        else:
            good = sum(comb(a, i) * comb(b, k - i) for i in range(q["need"], k + 1))
            part = Fraction(good, total)
            out["chance"] = f"{part.numerator}/{part.denominator}"
    return json.dumps(out, sort_keys=True, separators=(",", ":"))


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        print(answer(lines[i]))


main()
