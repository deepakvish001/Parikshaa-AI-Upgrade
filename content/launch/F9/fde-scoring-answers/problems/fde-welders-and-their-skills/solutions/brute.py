import json
import math
from fractions import Fraction


def pairs(case, side):
    out = []
    for i, r in enumerate(case["resumes"]):
        for s in r[side]:
            s = s.strip().lower()
            for a, b in case["aliases"].items():
                if a == s:
                    s = b
                    break
            if (i, s) not in out:
                out.append((i, s))
    return out


def top(some):
    names = sorted(s for _, s in some)
    best = None
    for s in names:
        if best is None or names.count(s) > names.count(best):
            best = s
    return best


def percent(a, b):
    return None if b == 0 else math.floor(Fraction(100 * a, b) + Fraction(1, 2))


for _ in range(int(input())):
    case = json.loads(input())
    key, read = pairs(case, "key"), pairs(case, "read")
    extra = [p for p in read if p not in key]
    missed = [p for p in key if p not in read]
    found = len(read) - len(extra)
    print(json.dumps({"found": found, "extra": len(extra), "missed": len(missed), "precision": percent(found, len(read)), "recall": percent(found, len(key)), "most_extra": top(extra), "most_missed": top(missed)}, sort_keys=True))
