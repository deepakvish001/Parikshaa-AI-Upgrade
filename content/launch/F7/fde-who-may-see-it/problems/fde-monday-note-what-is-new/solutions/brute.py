import json


def in_group(c, group):
    for e in reversed(c["log"]):
        if e["do"] in ("join", "leave") and e["group"] == group and e["who"] == c["person"]:
            return e["do"] == "join"
    return c["person"] in c["then"]["groups"].get(group, [])


def life(c, f):
    """The file as it was put in last (or as it was then), and the log lines after that; None when it is not there."""
    start, after = c["then"]["files"].get(f), []
    for e in c["log"]:
        if e.get("file") != f:
            continue
        if e["do"] == "add":
            start, after = e, []
        elif e["do"] == "delete":
            start, after = None, []
        elif start is not None:
            after.append(e)
    return start, after


def text_now(start, after, part):
    for e in reversed(after):
        if e.get("part") == part:
            return e["text"] if e["do"] == "edit" else None
    return start["parts"].get(part)


def readable(c, start, after):
    names = set(start["readers"]) | {e["with"] for e in after if "with" in e}
    for name in names:
        last = [e["do"] == "share" for e in after if e.get("with") == name]
        if (last[-1] if last else name in start["readers"]) and (name == c["person"] or in_group(c, name)):
            return True
    return False


for _ in range(int(input())):
    c = json.loads(input())
    then = c["then"]
    new, gone, changed, places = [], [], {}, []
    for f in sorted(set(then["files"]) | {e["file"] for e in c["log"] if "file" in e}):
        old = then["files"].get(f)
        before = old is not None and any(r == c["person"] or c["person"] in then["groups"].get(r, []) for r in old["readers"])
        start, after = life(c, f)
        now = start is not None and readable(c, start, after)
        if now and not before:
            new.append(f)
        if before and not now:
            gone.append(f)
        if before and now:
            diff = [p for p in "123456789" if old["parts"].get(p) != text_now(start, after, p)]
            if diff:
                changed[f] = diff
    for f, p in c["sources"]:
        place = None
        if f not in gone:
            start, after = life(c, f)
            quoted = then["files"][f]["parts"][p]
            for q in [p] + list("123456789"):
                if place is None and text_now(start, after, q) == quoted:
                    place = [f, q]
        places.append(place)
    print(json.dumps({"new": new, "gone": gone, "changed": changed, "sources": places, "note": "write again" if None in places else "holds"}, sort_keys=True))
