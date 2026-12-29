import json
from fractions import Fraction


def reasons(row, gate):
    if row is None or row["of"] == 0:
        return ["missing"]
    old = Fraction(100 * row["old"], row["of"])
    new = Fraction(100 * row["new"], row["of"])
    out = []
    if gate.get("floor") is not None and new < gate["floor"]:
        out.append("floor")
    if gate.get("drop") is not None and old - new > gate["drop"]:
        out.append("drop")
    return out


def answer(results, gates):
    whole = {x: sum(r[x] for r in results.values()) for x in ("of", "old", "new")}
    named = [g["kind"] for g in gates]
    failed = []
    for g in gates:
        if g["kind"] == "all":
            failed += [["all", why] for why in reasons(whole, g)]
        elif g["kind"] == "each":
            for name in sorted(results):
                if name not in named:
                    failed += [[name, why] for why in reasons(results[name], g)]
        else:
            failed += [[g["kind"], why] for why in reasons(results.get(g["kind"]), g)]
    return {"go": not failed, "failed": failed}


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(answer(c["results"], c["gates"]), sort_keys=True))
