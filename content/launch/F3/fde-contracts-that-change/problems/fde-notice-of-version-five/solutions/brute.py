import json

ALWAYS, NEVER, IF_USED, IF_NOT_USED = range(4)
VERDICT = {
    ("request", "added must"): ALWAYS, ("request", "added may"): NEVER, ("request", "removed"): IF_USED,
    ("request", "type"): IF_USED, ("request", "must"): IF_NOT_USED, ("request", "may"): NEVER,
    ("request", "words added"): NEVER, ("request", "words removed"): IF_USED,
    ("answer", "added must"): NEVER, ("answer", "added may"): NEVER, ("answer", "removed"): IF_USED,
    ("answer", "type"): IF_USED, ("answer", "must"): NEVER, ("answer", "may"): IF_USED,
    ("answer", "words added"): IF_USED, ("answer", "words removed"): NEVER,
}


def happened(a, b):
    if a is None:
        return ["added must" if b["must"] else "added may"]
    if b is None:
        return ["removed"]
    out = []
    if a["type"] != b["type"]:
        out.append("type")
    if (a["must"], b["must"]) == (False, True):
        out.append("must")
    if (a["must"], b["must"]) == (True, False):
        out.append("may")
    if a["type"] == b["type"] == "word":
        if [w for w in b["words"] if w not in a["words"]]:
            out.append("words added")
        if [w for w in a["words"] if w not in b["words"]]:
            out.append("words removed")
    return out


for _ in range(int(input())):
    c = json.loads(input())
    rows = []
    for side in ("answer", "request"):
        names = sorted(set(c["old"][side]) | set(c["new"][side]))
        for f in names:
            used = f in c["uses"][side]
            for what in happened(c["old"][side].get(f), c["new"][side].get(f)):
                v = VERDICT[side, what]
                breaks = v == ALWAYS or v == IF_USED and used or v == IF_NOT_USED and not used
                rows.append({"side": side, "field": f, "change": "added" if what.startswith("added ") else what, "breaks": breaks})
    rows.sort(key=lambda r: (r["side"], r["field"], r["change"]))
    print(json.dumps(rows, sort_keys=True))
