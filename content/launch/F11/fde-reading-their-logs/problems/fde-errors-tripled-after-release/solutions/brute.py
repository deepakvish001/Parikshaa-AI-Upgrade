import json
from fractions import Fraction


def check(case):
    old, new = [], []
    for name, start in case["servers"].items():
        for r in case["requests"]:
            if r["server"] == name:
                if start is None or r["at"] < start:
                    old.append(r["code"])
                else:
                    new.append(r["code"])
    worse = []
    if old and new:
        for code in sorted({c for c in new if c is not None}):
            b, a = old.count(code), new.count(code)
            if a >= case["least"] and Fraction(a, len(new)) > 2 * Fraction(b, len(old)):
                worse.append({"code": code, "before": b, "after": a})
    worse.sort(key=lambda w: w["after"], reverse=True)
    return {"before": len(old), "after": len(new), "worse": worse}


for _ in range(int(input())):
    print(json.dumps(check(json.loads(input())), sort_keys=True))
