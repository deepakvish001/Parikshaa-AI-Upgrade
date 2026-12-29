import json

for _ in range(int(input())):
    case = json.loads(input())
    copy = []
    for row in case["rows"]:
        copy.append(row["no"])
    print(json.dumps(copy))
