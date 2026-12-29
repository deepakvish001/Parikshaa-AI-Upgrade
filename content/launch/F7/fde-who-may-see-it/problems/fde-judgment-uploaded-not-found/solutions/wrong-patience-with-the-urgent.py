import json


def check_index(files, parts, now, grace):
    held = {}
    for p in parts:
        held.setdefault(p["file"], []).append(p)
    shelf = {f["id"] for f in files}
    urgent = [[i, "gone"] for i in held if i not in shelf]
    late, since = [], None
    for f in files:
        mine, readers = held.get(f["id"], []), set(f["readers"])
        if now - f["changed"] >= grace and any(set(p["readers"]) - readers for p in mine):
            urgent.append([f["id"], "open"])
            continue
        if now - f["changed"] < grace:
            continue
        if not mine:
            word = "missing"
        elif any(p["rev"] != f["rev"] or readers - set(p["readers"]) for p in mine):
            word = "old"
        elif len({p["part"] for p in mine}) < mine[0]["of"]:
            word = "torn"
        else:
            continue
        late.append([f["id"], word])
        since = f["changed"] if since is None else min(since, f["changed"])
    return {"urgent": sorted(urgent), "late": sorted(late), "since": since}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(check_index(c["files"], c["parts"], c["now"], c["grace"]), sort_keys=True))


main()
