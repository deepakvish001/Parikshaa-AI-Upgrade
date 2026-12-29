import json
from fractions import Fraction


def smallest(d, noise):
    hi = 1
    while hi * d * d < noise:
        hi *= 2
    lo = 0
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if mid * d * d >= noise:
            hi = mid
        else:
            lo = mid
    return hi


for _ in range(int(input())):
    c = json.loads(input())
    out = []
    for kind in ["all"] + sorted({r["kind"] for r in c["pilot"]}):
        rows = [r for r in c["pilot"] if kind in ("all", r["kind"])]
        m = len(rows)
        p = Fraction(len([r for r in rows if r["old"]]) + 1, m + 2)
        s = Fraction(len([r for r in rows if r["old"] is not r["new"]]) + 1, m + 2)
        d = Fraction(c["points"], 100)
        sees = [x for x in range(1, 101) if m * Fraction(x, 100) ** 2 >= 8 * s]
        out.append({"kind": kind, "have": m, "apart": smallest(d, 16 * p * (1 - p)), "same": smallest(d, 8 * s), "sees": sees[0] if sees else None})
    print(json.dumps(out, sort_keys=True))
