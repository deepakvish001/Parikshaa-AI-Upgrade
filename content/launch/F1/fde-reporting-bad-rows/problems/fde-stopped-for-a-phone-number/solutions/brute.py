import json

for _ in range(int(input())):
    case = json.loads(input())
    told = []
    for place, r in enumerate(case["rows"]):
        for order, code in enumerate(r["found"]):
            if code not in case["levels"] or case["levels"][code] == "error":
                told.append((place, 0, order, [r["row"], "error", code]))
            elif case["levels"][code] == "warning" and code not in r["agreed"]:
                told.append((place, 1, order, [r["row"], "warning", code]))
    told.sort(key=lambda x: x[:3])
    held = {x[0] for x in told if x[1] == 0}
    numbers = [r["row"] for r in case["rows"]]
    print(json.dumps({
        "loaded": [n for i, n in enumerate(numbers) if i not in held],
        "stopped": [n for i, n in enumerate(numbers) if i in held],
        "messages": [x[3] for x in told],
    }, sort_keys=True))
