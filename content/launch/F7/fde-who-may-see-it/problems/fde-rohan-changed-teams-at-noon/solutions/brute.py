import json


def opens(c, file):
    who = c["chat"]["person"]
    for reader in c["files"].get(file, []):
        if reader == who:
            return True
        for r in c["members"]:
            started = r["from"] <= c["now"]
            ended = r["to"] is not None and r["to"] <= c["now"]
            if r["person"] == who and r["group"] == reader and started and not ended:
                return True
    return False


for _ in range(int(input())):
    c = json.loads(input())
    turns = c["chat"]["turns"]
    best = 0
    for length in range(len(turns) + 1):
        if all(opens(c, s) for turn in turns[:length] for s in turn["sources"]):
            best = length
    print(json.dumps({"history": [x["n"] for x in turns[:best]], "files": [f for f in c["found"] if opens(c, f)]}, sort_keys=True))
