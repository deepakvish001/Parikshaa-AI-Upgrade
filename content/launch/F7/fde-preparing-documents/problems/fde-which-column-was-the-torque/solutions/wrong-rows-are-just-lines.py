def cut_page(lines, size):
    parts, room = [], 0
    for line in lines:
        if not parts or len(line) > room:
            parts.append([])
            room = size
        parts[-1].append(line)
        room -= len(line)
    return parts


import json
for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(cut_page(case["lines"], case["size"]), sort_keys=True))
