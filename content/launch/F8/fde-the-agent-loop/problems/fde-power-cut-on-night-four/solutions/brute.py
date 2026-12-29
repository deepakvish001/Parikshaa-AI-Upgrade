import json

for _ in range(int(input())):
    case = json.loads(input())
    asked, nights = [], []
    for k, town in enumerate(case["towns"], 1):
        hits = sum(1 for c in case["cuts"] if c["night"] == k)
        asked += [k] * (hits + 1)
        nights.append({"night": k, "town": town, "from": case["towns"][k - 2] if k > 1 else "home"})
    print(json.dumps({"nights": nights, "asked": asked, "starts": len(case["cuts"]) + 1}, sort_keys=True))
