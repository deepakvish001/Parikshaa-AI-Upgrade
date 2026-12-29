import json
import math
from fractions import Fraction

HALF = Fraction(1, 2)


def exact(text):
    return Fraction(text.replace(",", ""))


def evening(bills):
    dues, pays = [], []
    for b in bills:
        due = Fraction(0)
        for x in b["lines"]:
            due += Fraction(math.floor(exact(x["qty"]) * exact(x["rate"]) * 100 + HALF), 100)
        ways = {p["by"] for p in b["paid"]}
        if ways == {"cash"}:
            due = Fraction(math.floor(due + HALF))
        dues.append(due)
        pays.append(sum((exact(p["amount"]) for p in b["paid"]), Fraction(0)))
    ways = {p["by"] for b in bills for p in b["paid"]}
    by = {w: int(100 * sum(exact(p["amount"]) for b in bills for p in b["paid"] if p["by"] == w)) for w in ways}
    late = [{"no": b["no"], "short": int(100 * (d - p))} for b, d, p in zip(bills, dues, pays) if d != p]
    return {"due": int(100 * sum(dues)), "paid": int(100 * sum(pays)), "by": by, "open": late}


for _ in range(int(input())):
    print(json.dumps(evening(json.loads(input())["bills"]), sort_keys=True))
