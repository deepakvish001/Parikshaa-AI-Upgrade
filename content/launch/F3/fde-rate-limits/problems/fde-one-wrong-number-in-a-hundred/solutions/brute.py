import json

for _ in range(int(input())):
    case = json.loads(input())
    wrong = sorted(x for x in case["numbers"] if x in case["wrong"])
    told = len(case["numbers"]) - len(wrong)
    print(json.dumps({"wrong": wrong, "told": told, "told_again": 0, "not_told": 0}, sort_keys=True))
