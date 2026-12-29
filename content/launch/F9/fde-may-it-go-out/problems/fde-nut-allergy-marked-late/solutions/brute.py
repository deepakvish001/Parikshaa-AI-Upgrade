import json


def story(cid, events, stop):
    """version, kind and closed of one complaint after these events; stop is the number of the stopping event."""
    version, kind, closed = None, None, False
    for number, e in enumerate(events, 1):
        if e["id"] == cid:
            if e["do"] == "came":
                version = "old" if stop is not None and number > stop else e["to"]
            elif e["do"] == "closed":
                closed = True
            elif e["do"] == "sorted" and not closed and kind is None and e["by"] == version:
                kind = e["kind"]
        if number == stop and version == "new" and not closed:
            version, kind = "old", None
    return version, kind, closed


def tell(events, limit):
    stop, reported = None, []
    for number, e in enumerate(events, 1):
        if e["do"] == "danger" and e["id"] not in reported:
            version, kind, _ = story(e["id"], events[:number], None)
            if version == "new" and kind is not None:
                reported.append(e["id"])
                if len(reported) == limit:
                    stop = number
                    break
    ids = [e["id"] for e in events if e["do"] == "came"]
    again, check = [], []
    if stop is not None:
        for e in events[:stop]:
            if e["do"] == "came":
                version, kind, closed = story(e["id"], events[:stop], None)
                if version == "new" and not closed:
                    again.append(e["id"])
                if version == "new" and closed and kind is not None:
                    check.append(e["id"])
    left = {}
    for cid in ids:
        version, kind, closed = story(cid, events, stop)
        if not closed:
            left[cid] = [version, kind]
    return {"stopped_at": stop, "given_again": again, "to_check": check, "open": left}


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(tell(c["events"], c["limit"]), sort_keys=True))
