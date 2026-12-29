import json


def same(a, b):
    if type(a) is not type(b):
        return False
    if type(a) is dict:
        return a.keys() == b.keys() and all(same(a[k], b[k]) for k in a)
    if type(a) is list:
        return len(a) == len(b) and all(same(x, y) for x, y in zip(a, b))
    return a == b


for _ in range(int(input())):
    case = json.loads(input())
    calls, changing, out = case["calls"], case["changing"], []
    for i, call in enumerate(calls):
        before = 0
        for j in range(i - 1, -1, -1):
            if calls[j]["tool"] in changing and call["tool"] not in changing and out[j] == "run":
                break
            before += same(calls[j], call)
        out.append("run" if before < case["limit"] else "warn" if before == case["limit"] else "stop")
        if out[-1] == "stop":
            break
    print(json.dumps(out))
