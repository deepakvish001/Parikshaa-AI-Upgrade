import json


def answer(case):
    marked = case["marked"]
    infinity = 10 ** 9
    bars = [infinity] + sorted({s for s, _ in marked}, reverse=True)
    priced = []
    for b in bars:
        wrong = [1 for s, good in marked if s >= b and not good]
        missed = [1 for s, good in marked if s < b and good]
        priced.append(len(wrong) * case["wrong_cost"] + len(missed) * case["miss_cost"])
    cost = min(priced)
    bar = bars[priced.index(cost)]
    replies = []
    for ask in case["asks"]:
        left, reply = [a for a in ask if a[1] >= bar], []
        while left and len(reply) < case["most"]:
            top = max(s for _, s in left)
            pick = min(i for i, s in left if s == top)
            reply.append(pick)
            left = [a for a in left if a[0] != pick]
        replies.append(reply)
    return {"bar": None if bar == infinity else bar, "cost": cost, "replies": replies}


for _ in range(int(input())):
    print(json.dumps(answer(json.loads(input())), sort_keys=True))
