import json
from fractions import Fraction


def report(rows):
    old = len([r for r in rows if r["old_ok"]])
    new = len([r for r in rows if r["new_ok"]])
    found = []
    for kind in sorted({r["kind"] for r in rows}):
        mine = [r for r in rows if r["kind"] == kind]
        lost = sum(int(r["old_ok"]) - int(r["new_ok"]) for r in mine)
        if lost > 0:
            found.append((Fraction(lost, len(mine)), [kind, lost, len(mine)]))
    found.sort(key=lambda f: f[0], reverse=True)
    word = "same" if old == new else "better" if new > old else "worse"
    return {"of": len(rows), "old": old, "new": new, "overall": word, "worse_kinds": [f[1] for f in found]}


for _ in range(int(input())):
    print(json.dumps(report(json.loads(input())), sort_keys=True))
