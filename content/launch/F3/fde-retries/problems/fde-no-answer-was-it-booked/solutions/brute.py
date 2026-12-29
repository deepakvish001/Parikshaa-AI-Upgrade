import json

for _ in range(int(input())):
    case = json.loads(input())
    calls = case["calls"]
    plan = [calls[min(k, len(calls) - 1)] for k in range(case["tries"])]
    ends = [k for k, c in enumerate(plan) if c["done"] or c["status"] not in (0, 429, 500, 502, 503, 504)]
    if not ends:
        print(json.dumps({"returned": None, "open": [], "books": len(plan)}, sort_keys=True))
    elif plan[ends[0]]["done"]:
        print(json.dumps({"returned": "B-1", "open": ["B-1"], "books": ends[0] + 1}, sort_keys=True))
    else:
        print(json.dumps({"returned": None, "open": [], "books": ends[0] + 1}, sort_keys=True))
