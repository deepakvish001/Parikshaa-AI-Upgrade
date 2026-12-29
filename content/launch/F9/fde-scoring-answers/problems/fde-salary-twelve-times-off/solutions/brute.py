import json
from fractions import Fraction as F


def limits(k, rule):
    room = max(F(rule["abs"]), F(k * rule["pct"], 100))
    return k - room, k + room


def verdict(row, rule):
    k, r = row["key"], row["read"]
    if r is None:
        return "missing"
    lo, hi = limits(k, rule)
    if lo <= r <= hi:
        return "right"
    if lo / 12 <= r <= hi / 12:
        return "unit"
    lo, hi = limits(12 * k, rule)
    if lo <= r <= hi:
        return "unit"
    return "high" if r > k else "low"


for _ in range(int(input())):
    case = json.loads(input())
    said = [(row["field"], verdict(row, case["rules"][row["field"]])) for row in case["rows"]]
    print(json.dumps({f: {v: said.count((f, v)) for v in ("right", "unit", "high", "low", "missing")} for f in case["rules"]}, sort_keys=True))
