import json


def form(line):
    out = ""
    for ch in line:
        if ch in "0123456789":
            if not out.endswith("\x00"):
                out += "\x00"
        else:
            out += ch
    return out


def edge(page):
    return page if len(page) <= 4 else page[:2] + page[-2:]


for _ in range(int(input())):
    pages = json.loads(input())
    edges = [[form(x) for x in edge(p)] for p in pages]
    out = []
    for p in pages:
        kept = []
        for k, line in enumerate(p):
            if k < 2 or k + 2 >= len(p):
                hits = len([1 for e in edges if form(line) in e])
                if hits > 1 and hits * 3 >= len(pages):
                    continue
            kept.append(line)
        out.append(kept)
    print(json.dumps(out, sort_keys=True))
