import hashlib
import json


def read_stick(runs, bundles):
    def sha(text):
        return hashlib.sha256(text.encode("utf-8")).hexdigest()

    def number(version):
        return tuple(int(p) for p in version.split("."))

    def fault(b):
        if sha(b["manifest"])[:12] != b["phone"]:
            return "manifest"
        rows, there = json.loads(b["manifest"])["files"], b["files"]
        if any(f["path"].startswith("/") or ".." in f["path"].split("/") for f in rows):
            return "path"
        if any(f["path"] not in there for f in rows):
            return "missing"
        if len(there) > len(rows):
            return "extra"
        for f in rows:
            text = there[f["path"]]
            if len(text.encode("utf-8")) != f["bytes"] or sha(text) != f["sha256"]:
                return "changed"
        return None

    bad, good = {}, []
    for b in bundles:
        why = fault(b)
        if why:
            bad[b["name"]] = why
        else:
            m = json.loads(b["manifest"])
            good.append((m["from"], m["to"], b["name"]))

    way = {}  # from a version: (the end, the names)
    for start, end, name in sorted(good, key=lambda g: number(g[0]), reverse=True):
        last, names = way.get(end, (end, []))
        new = (last, [name] + names)
        if start in way:
            old = way[start]
            if number(new[0]) < number(old[0]):
                continue
            if new[0] == old[0] and (len(new[1]), new[1]) > (len(old[1]), old[1]):
                continue
        way[start] = new
    version, install = runs, []
    while True:
        steps = [(tuple(-x for x in number(g[1])), g[2], g[1]) for g in good if g[0] == version]
        if not steps:
            break
        install.append(min(steps)[1])
        version = min(steps)[2]
    return {"bad": bad, "install": install, "version": version}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_stick(case["runs"], case["bundles"]), sort_keys=True))


main()
