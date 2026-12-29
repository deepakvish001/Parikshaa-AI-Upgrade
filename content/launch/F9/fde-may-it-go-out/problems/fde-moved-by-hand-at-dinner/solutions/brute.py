import json
from fractions import Fraction


def ring(case):
    events, out, on = case["events"], [], False
    for m in sorted({e["at"] for e in events}):
        near = [e for e in events if m - case["minutes"] < e["at"] <= m]
        new = [e["moved"] for e in near if e["by"] == "new"]
        old = [e["moved"] for e in near if e["by"] == "old"]
        if min(len(new), len(old)) < case["need"]:
            continue
        above = Fraction(sum(new), len(new)) - Fraction(sum(old), len(old))
        now = above > Fraction(case["gap"], 100)
        if now != on:
            out.append([m, "on" if now else "off"])
            on = now
    return out


for _ in range(int(input())):
    print(json.dumps(ring(json.loads(input()))))
