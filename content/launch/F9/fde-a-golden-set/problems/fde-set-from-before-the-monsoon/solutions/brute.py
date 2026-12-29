import json
from fractions import Fraction


def verdict(q, entries):
    word = "good"
    for note in q["notes"]:
        story = [e for e in entries if e["note"] == note]
        if story and story[-1]["what"] == "withdrawn":
            return "retire"
        if any(not e["on"] < q["checked"] for e in story):
            word = "recheck"
    return word


for _ in range(int(input())):
    c = json.loads(input())
    entries = [e for e in c["notes"] if not e["on"] > c["today"]]
    says = [(verdict(q, entries), q) for q in c["golden"]]
    good = [q["kind"] for v, q in says if v == "good"]
    total = sum(c["calls"].values())
    thin = []
    for kind, n in c["calls"].items():
        here = Fraction(good.count(kind), len(good)) if good else Fraction(-1)
        if here < Fraction(n, 2 * total):
            thin.append(kind)
    print(json.dumps({"retire": [q["id"] for v, q in says if v == "retire"], "recheck": [q["id"] for v, q in says if v == "recheck"], "thin": sorted(thin)}, sort_keys=True))
