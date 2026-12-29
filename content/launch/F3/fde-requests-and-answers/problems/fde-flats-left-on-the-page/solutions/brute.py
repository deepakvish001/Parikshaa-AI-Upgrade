import json


def shown_at(case, hour):
    for k in range(hour, -1, -1):
        a = case["answers"][k]
        if a["status"] == 200:
            return json.loads(a["body"])["available"]
        if a["status"] == 404:
            return None
    return case["old"]


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps({"shown": [shown_at(case, h) for h in range(len(case["answers"]))]}))
