import json
from fractions import Fraction


def answer(rows, findings, limits):
    if rows == 0:
        return "reject", "no rows", 0
    bad = len({f["row"] for f in findings if f["level"] == "error"})
    share = Fraction(bad, rows)
    crowd = bad > limits["few"]
    if crowd and share > Fraction(limits["reject"], 100):
        return "reject", "bad rows", bad
    best = None
    for p in sorted({f["problem"] for f in findings}):
        n = len({f["row"] for f in findings if f["problem"] == p})
        if n > limits["few"] and Fraction(n, rows) > Fraction(limits["same"], 100) and (best is None or n > best[0]):
            best = (n, p)
    if best is not None:
        return "hold", "same: " + best[1], bad
    if crowd and share > Fraction(limits["hold"], 100):
        return "hold", "bad rows", bad
    return "accept", "ok", bad


for _ in range(int(input())):
    case = json.loads(input())
    verdict, reason, bad = answer(case["rows"], case["findings"], case["limits"])
    print(json.dumps({"verdict": verdict, "reason": reason, "bad": bad, "load": case["rows"] - bad if verdict == "accept" else 0}, sort_keys=True))
