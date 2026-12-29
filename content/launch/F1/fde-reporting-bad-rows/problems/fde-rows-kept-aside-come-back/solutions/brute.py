import json


def check(cells):
    problems = []
    if not cells["id"]:
        problems.append("no id")
    if cells["class"] not in [str(k) for k in range(1, 13)]:
        problems.append("class not 1 to 12")
    if not cells["age"]:
        problems.append("no age")
    return problems


def play(steps):
    aside, loads, answers = [], [], []
    for step in steps:
        said = []
        if "file" in step:
            brought = [r["cells"]["id"] for r in step["rows"] if r["cells"]["id"]]
            for h in aside:
                if h["state"] == "waiting" and h["cells"]["id"] in brought:
                    h["state"] = "replaced"
            for r in step["rows"]:
                if check(r["cells"]) == []:
                    loads.append((step["file"], r["cells"]))
                else:
                    said.append("%d-%d" % (step["file"], r["row"]))
                    aside.append({"name": said[-1], "file": step["file"], "cells": r["cells"], "state": "waiting"})
        else:
            for f in step["fixes"]:
                match = [h for h in aside if h["name"] == f["hold"]]
                problems = []
                if not match:
                    result = "unknown"
                elif match[0]["state"] != "waiting":
                    result = match[0]["state"]
                else:
                    h = match[0]
                    h["cells"] = {k: f["cells"][k] if k in f["cells"] else h["cells"][k] for k in ("id", "class", "age")}
                    problems = check(h["cells"])
                    if problems:
                        result = "waiting"
                    elif any(n >= h["file"] and c["id"] == h["cells"]["id"] for n, c in loads):
                        result = h["state"] = "replaced"
                    else:
                        loads.append((h["file"], h["cells"]))
                        result, h["state"] = "loaded", "done"
                said.append([f["hold"], result, problems])
        answers.append(said)
    children = {}
    for n, c in sorted(loads, key=lambda x: x[0]):
        children[c["id"]] = c
    return {"steps": answers, "report": {"children": children, "waiting": {h["name"]: check(h["cells"]) for h in aside if h["state"] == "waiting"}}}


for _ in range(int(input())):
    print(json.dumps(play(json.loads(input())), sort_keys=True))
