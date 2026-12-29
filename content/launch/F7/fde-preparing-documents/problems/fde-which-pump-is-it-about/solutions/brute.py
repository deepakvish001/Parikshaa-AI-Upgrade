import json

for _ in range(int(input())):
    case = json.loads(input())
    lines, out = case["lines"], []
    for at, (level, text) in enumerate(lines):
        if level != 0:
            continue
        above, best = [], 99
        for up in range(at - 1, -1, -1):
            if 0 < lines[up][0] < best:
                best = lines[up][0]
                above.append(lines[up][1])
        out.append({"path": [case["name"]] + above[::-1], "text": text})
    print(json.dumps(out, sort_keys=True))
