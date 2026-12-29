import json

for _ in range(int(input())):
    case = json.loads(input())
    parts = case["parts"]
    deep = {p["name"]: set(p["needs"]) for p in parts}
    for _ in parts:
        for name in deep:
            for other in list(deep[name]):
                deep[name] |= deep.get(other, set())
    good, bad, rounds = [], [], []
    while True:
        blocked = [n for n in deep if n not in bad and deep[n] & set(bad)]
        over = good + bad + blocked
        start = [p["name"] for p in parts if p["name"] not in over and all(x in good for x in p["needs"]) and all(x in over for x in p["after"])]
        start = start[:case["hands"]]
        if not start:
            break
        rounds.append(start)
        for name in start:
            (bad if name in case["fails"] else good).append(name)
    said = {}
    for name in deep:
        if name in good or name in bad:
            said[name] = {"is": "done" if name in good else "failed"}
        elif name in blocked:
            said[name] = {"is": "blocked", "because": sorted(deep[name] & set(bad))}
        else:
            said[name] = {"is": "stuck"}
    print(json.dumps({"rounds": rounds, "parts": said}, sort_keys=True))
