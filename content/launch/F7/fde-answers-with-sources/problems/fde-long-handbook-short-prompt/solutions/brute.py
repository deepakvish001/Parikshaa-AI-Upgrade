import json


def longest(costs, begin, room):
    best = begin
    for end in range(begin, len(costs) + 1):
        if sum(costs[begin:end]) <= room:
            best = end
    return best


for _ in range(int(input())):
    case = json.loads(input())
    rest = case["budget"] - case["fixed"]
    if rest < 0:
        print("null")
        continue
    costs = [[p["words"] + 1 for p in part["passages"]] for part in case["parts"]]
    first = [longest(c, 0, rest * part["percent"] // 100) for c, part in zip(costs, case["parts"])]
    second = []
    for i, c in enumerate(costs):
        spent = sum(sum(c2[:k]) for c2, k in zip(costs, second + first[i:]))
        second.append(longest(c, first[i], rest - spent))
    free = rest - sum(sum(c[:k]) for c, k in zip(costs, second))
    take = {part["name"]: [p["rule"] for p in part["passages"][:k]] for part, k in zip(case["parts"], second)}
    print(json.dumps({"take": take, "free": free}, sort_keys=True))
