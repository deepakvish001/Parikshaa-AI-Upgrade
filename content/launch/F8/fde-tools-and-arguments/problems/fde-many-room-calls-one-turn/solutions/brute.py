import json


def touched(case, call):
    out = []
    for how in ("reads", "writes"):
        for kind, name in case["tools"][call["tool"]][how]:
            out.append((how, kind, "all" if name is None or call["args"].get(name) is None else "=" + call["args"][name]))
    return out


def quarrel(one, two):
    for how1, kind1, thing1 in one:
        for how2, kind2, thing2 in two:
            if kind1 == kind2 and "writes" in (how1, how2) and ("all" in (thing1, thing2) or thing1 == thing2):
                return True
    return False


for _ in range(int(input())):
    case = json.loads(input())
    waiting = [(call["id"], touched(case, call)) for call in case["calls"]]
    batches = []
    while waiting:
        batch, rest, before = [], [], []
        for item in waiting:
            if len(batch) < case["limit"] and not any(quarrel(item[1], old) for old in before):
                batch.append(item[0])
            else:
                rest.append(item)
            before.append(item[1])
        batches.append(batch)
        waiting = rest
    print(json.dumps(batches))
