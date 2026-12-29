import json

AGAIN = [None, 0, 429, 500, 502, 503, 504]

for _ in range(int(input())):
    case = json.loads(input())
    history = {r: [] for r in case["refs"]}
    asked = {r: 0 for r in history}
    sent = []
    for _ in range(case["rounds"]):
        todo = [r for r in history if not history[r] or history[r][-1] in AGAIN]
        while todo:
            group, todo = todo[:case["size"]], todo[case["size"]:]
            sent.append(group)
            whole = case["calls"].get(str(len(sent)))
            for r in group:
                if whole is not None:
                    history[r].append(whole)
                    continue
                plan = case["parts"].get(r, [])
                history[r].append(plan[asked[r]] if asked[r] < len(plan) else 200)
                asked[r] += 1
    labels = {r: "L-" + r for r in history if history[r][-1] == 200}
    failed = {r: history[r][-1] for r in history if history[r][-1] != 200}
    print(json.dumps({"result": {"labels": labels, "failed": failed}, "sent": sent}, sort_keys=True))
