import json


def study(case):
    marks, slow, names, hanging = case["marks"], 0, [], []
    chosen = []
    for order in sorted({m["order"] for m in marks}):
        mine = [m for m in marks if m["order"] == order]
        if mine[-1]["step"] != "done":
            hanging.append({"order": order, "step": mine[-1]["step"]})
        elif mine[-1]["ms"] - mine[0]["ms"] > case["limit"]:
            slow += 1
            chosen.append(mine)
    for mine in chosen:
        for m in mine:
            if m["step"] != "done" and m["step"] not in names:
                names.append(m["step"])
    parts = []
    for name in sorted(names):
        total = 0
        for mine in chosen:
            for i in range(1, len(mine)):
                if mine[i - 1]["step"] == name:
                    total += mine[i]["ms"] - mine[i - 1]["ms"]
        parts.append({"step": name, "ms": total})
    parts.sort(key=lambda p: p["ms"], reverse=True)
    return {"slow": slow, "parts": parts, "hanging": hanging}


for _ in range(int(input())):
    print(json.dumps(study(json.loads(input())), sort_keys=True))
