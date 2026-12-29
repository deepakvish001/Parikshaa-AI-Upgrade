import json


def orders(names):
    if not names:
        yield []
    for i, name in enumerate(names):
        for rest in orders(names[:i] + names[i + 1:]):
            yield [name] + rest


def cost(order, c):
    total = 0
    for j, call in enumerate(c["calls"]):
        best = 0
        for old in c["calls"][:j]:
            if call["at"] - old["at"] > c["ttl"]:
                continue
            same = 0
            for name in order:
                if old["parts"][name][0] != call["parts"][name][0]:
                    break
                same += call["parts"][name][1]
            best = max(best, same)
        if best < c["least"]:
            best = 0
        everything = call["question"] + sum(n for _, n in call["parts"].values())
        total += best * c["cached_price"] + (everything - best) * c["price"]
    return total


def best_order(c):
    table = [(cost(o, c), i, o) for i, o in enumerate(orders(c["parts"]))]
    bill, _, order = min(table)
    return {"order": order, "bill": bill, "now": table[0][0]}


for _ in range(int(input())):
    print(json.dumps(best_order(json.loads(input())), sort_keys=True))
