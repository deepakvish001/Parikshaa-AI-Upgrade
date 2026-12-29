import json
from collections import Counter


def come_back(shops, base, top, limit):
    back = {}
    for s in shops:
        window = min(top, base * 2 ** (s["tries"] - 1))
        spread = s["draw"] * (window + 1) // 1000
        if s["retry_after"]:
            spread = s["draw"] * (s["retry_after"] + 1) // 1000
        back[s["shop"]] = s["failed_at"] + spread
    crowd = Counter(back.values())
    second = min(crowd, key=lambda x: (-crowd[x], x))
    refused = sum(max(0, calls - limit) for calls in crowd.values())
    return {"back": back, "busiest": [second, crowd[second]], "refused": refused}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(come_back(case["shops"], case["base"], case["top"], case["limit"]), sort_keys=True))


main()
