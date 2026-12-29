import hashlib
import json


def digest(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def weight(version):
    a, b, c = version.split(".")
    return int(a) * 10000 + int(b) * 100 + int(c)


for _ in range(int(input())):
    c = json.loads(input())
    bad, good = {}, []
    for b in c["bundles"]:
        if not digest(b["manifest"]).startswith(b["phone"]):
            bad[b["name"]] = "manifest"
            continue
        m = json.loads(b["manifest"])
        want = {f["path"]: (f["bytes"], f["sha256"]) for f in m["files"]}
        have = {p: (len(x.encode("utf-8")), digest(x)) for p, x in b["files"].items()}
        if any(p[:1] == "/" or "/../" in "/" + p + "/" for p in want):
            bad[b["name"]] = "path"
        elif set(want) - set(have):
            bad[b["name"]] = "missing"
        elif set(have) - set(want):
            bad[b["name"]] = "extra"
        elif want != have:
            bad[b["name"]] = "changed"
        else:
            good.append((m["from"], m["to"], b["name"]))
    chains = [([], c["runs"])]
    for names, at in chains:
        for start, end, name in good:
            if start == at:
                chains.append((names + [name], end))
    names, at = sorted(chains, key=lambda x: (-weight(x[1]), len(x[0]), x[0]))[0]
    print(json.dumps({"bad": bad, "install": names, "version": at}, sort_keys=True))
