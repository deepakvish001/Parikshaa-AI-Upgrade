import json


def same(a, b):
    return a["model"] == b["model"] and a["path"] == b["path"] and a["text"].split() == b["text"].split()


for _ in range(int(input())):
    case = json.loads(input())
    notes, used = [], set()
    for part in case["new"]:
        for at, before in enumerate(case["old"]):
            if at not in used and same(part, before):
                used.add(at)
                notes.append(at + 1)
                break
        else:
            notes.append(None)
    print(json.dumps({"ids": "ok", "notes": notes}, sort_keys=True))
