def with_path(name, lines):
    out, last = [], {}
    for level, text in lines:
        if level == 0:
            out.append({"path": [name] + [last[k] for k in sorted(last)], "text": text})
        else:
            last[level] = text
    return out


import json
for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(with_path(case["name"], case["lines"]), sort_keys=True))
