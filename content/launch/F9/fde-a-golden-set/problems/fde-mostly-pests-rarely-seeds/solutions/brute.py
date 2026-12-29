import json
from fractions import Fraction


for _ in range(int(input())):
    c = json.loads(input())
    kinds = sorted({x["kind"] for x in c["calls"]})
    lists = {k: sorted([x["at"], x["id"]] for x in c["calls"] if x["kind"] == k) for k in kinds}
    got = {k: min(c["least"], len(lists[k])) for k in kinds}
    free = c["places"] - sum(got.values())
    claims = []
    for k in kinds:
        size = len(lists[k])
        for number in range(got[k] + 1, size + 1):
            claims.append((-Fraction(size, number), k))
    for _, k in sorted(claims)[:free]:
        got[k] += 1
    out = {}
    for k in kinds:
        size, p = len(lists[k]), got[k]
        ids, i = [], 0
        for place, (_, name) in enumerate(lists[k]):
            if i < p and place == ((2 * i + 1) * size) // (2 * p):
                ids.append(name)
                i += 1
        out[k] = ids
    print(json.dumps(out, sort_keys=True))
