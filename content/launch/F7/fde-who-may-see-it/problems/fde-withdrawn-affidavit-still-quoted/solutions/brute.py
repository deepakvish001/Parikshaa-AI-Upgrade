import json


def shelf(files):
    parts = {}
    for f in files:
        for text in f["parts"]:
            parts.setdefault(tuple(sorted(set(text.split()))), set()).add(f["id"])
    return parts


for _ in range(int(input())):
    c = json.loads(input())
    files, out = list(c["files"]), []
    for s in c["steps"]:
        if "find" in s:
            out.append(sorted({i for words, ids in shelf(files).items() if s["find"] in words for i in ids}))
        elif "add" in s:
            files.append(s["add"])
        else:
            before = len(shelf(files))
            files = [f for f in files if f["id"] != s["delete"]]
            out.append(before - len(shelf(files)))
    end = shelf(files)
    print(json.dumps({"steps": out, "words": sorted({w for p in end for w in p}), "parts": len(end), "links": sum(map(len, end))}, sort_keys=True))
