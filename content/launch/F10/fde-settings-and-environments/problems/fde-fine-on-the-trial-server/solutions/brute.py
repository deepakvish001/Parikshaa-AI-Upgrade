import json

GONE = object()


def kind(v):
    return [kind(x) for x in v] if type(v) is list else (type(v).__name__, v)


def walk(a, b, names, may, must, out):
    path = ".".join(names)
    may, must = may or path in MAY, must or path in MUST
    sa, sb = type(a) is dict, type(b) is dict
    if sa or sb:
        left, right = a if sa else {}, b if sb else {}
        for k in {**left, **right}:
            walk(left.get(k, GONE), right.get(k, GONE), names + [k], may, must, out)
        a, b = GONE if sa else a, GONE if sb else b
    if a is GONE and b is GONE:
        return
    if b is GONE:
        out.append((path, "only_trial"))
    elif a is GONE:
        out.append((path, "only_live"))
    elif kind(a) == kind(b):
        if must:
            out.append((path, "same"))
    elif not (may or must):
        out.append((path, "differs"))


for _ in range(int(input())):
    case = json.loads(input())
    MAY, MUST, out = set(case["may_differ"]), set(case["must_differ"]), []
    for k in {**case["trial"], **case["live"]}:
        walk(case["trial"].get(k, GONE), case["live"].get(k, GONE), [k], False, False, out)
    print(json.dumps([{"at": p, "what": w} for p, w in sorted(out)], sort_keys=True))
