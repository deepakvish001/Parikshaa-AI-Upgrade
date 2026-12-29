import json


def on_paper(case):
    names = [p["step"] for p in case["plan"]]
    final = [p["step"] for p in case["plan"] if not p["undo"]]
    up = [n for n in names if n in case["standing"]]
    asked, calls, number = [], [], 0
    if case["journal"] and case["journal"][-1][1] in ("start", "undo"):
        asked.append(case["journal"][-1][0])
    if len(up) == len(names) or any(n in up for n in final):
        result, todo = "forward", [["do", n] for n in names if n not in up]
        up = names
    else:
        result, todo = "back", [["undo", n] for n in reversed(up)]
        up = []
    while todo:
        number += 1
        when = [w for k, w in case["stops"] if k == number]
        if when:
            asked.append(todo[0][1])
        if when != ["before"]:
            calls.append(todo.pop(0))
    return {"result": result, "calls": calls, "asked": asked, "standing": sorted(up)}


for _ in range(int(input())):
    print(json.dumps(on_paper(json.loads(input())), sort_keys=True))
