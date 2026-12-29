import json


def newer(a, b):
    """Is a at least b?"""
    for x, y in zip(a.split("."), b.split(".")):
        if int(x) != int(y):
            return int(x) > int(y)
    return True


for _ in range(int(input())):
    c = json.loads(input())
    rel, have = c["release"], c["installed"]
    names = sorted(rel)
    missing = []
    waits = {(a, b): False for a in names for b in names}
    for a in names:
        for b in sorted(rel[a]["needs"]):
            v = rel[a]["needs"][b]
            if b in have and newer(have[b], v):
                continue
            if b in rel and newer(rel[b]["version"], v):
                waits[a, b] = True
            else:
                missing.append([a, b, v])
    if missing:
        print(json.dumps({"missing": missing}))
        continue
    reach = dict(waits)
    for m in names:
        for a in names:
            if reach[a, m]:
                for b in names:
                    if reach[m, b]:
                        reach[a, b] = True
    circle = [a for a in names if reach[a, a]]
    if circle:
        print(json.dumps({"circle": circle}))
        continue
    wave = {a: 0 for a in names}
    for _ in names:
        for a in names:
            for b in names:
                if waits[a, b]:
                    wave[a] = max(wave[a], wave[b] + 1)
    count = 1 + max(wave.values()) if names else 0
    print(json.dumps({"waves": [[a for a in names if wave[a] == k] for k in range(count)]}))
