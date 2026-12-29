import json


def same(a, b, ignore):
    if type(a) is not type(b):
        return False
    if type(a) is dict:
        x, y = [k for k in a if k not in ignore], [k for k in b if k not in ignore]
        return set(x) == set(y) and all(same(a[k], b[k], ignore) for k in x)
    if type(a) is list:
        return len(a) == len(b) and all(same(p, q, ignore) for p, q in zip(a, b))
    return a == b


for _ in range(int(input())):
    case = json.loads(input())
    trace, ignore = case["trace"], case["ignore"]
    walls = [i for i, r in enumerate(trace) if r["tool"] in case["changing"]]
    passed, used, given, since, returned = 0, set(), [], [], None
    for call in case["calls"]:
        low = walls[passed - 1] + 1 if passed else 0
        high = walls[passed] if passed < len(walls) else len(trace)
        at = None
        if call["tool"] in case["changing"]:
            if passed < len(walls) and trace[high]["tool"] == call["tool"] and same(trace[high]["args"], call["args"], ignore):
                at, passed, since = high, passed + 1, []
        else:
            fits = [i for i in range(low, high) if trace[i]["tool"] == call["tool"] and same(trace[i]["args"], call["args"], ignore)]
            before = sum(1 for x in since if x["tool"] == call["tool"] and same(x["args"], call["args"], ignore))
            since.append(call)
            if fits:
                at = fits[min(before, len(fits) - 1)]
        if at is None:
            wall = {"tool": trace[walls[passed]]["tool"], "args": trace[walls[passed]]["args"]} if passed < len(walls) else None
            returned = {"end": "left", "call": call, "recorded": wall}
            break
        used.add(at)
        given.append(trace[at]["answer"])
    if returned is None:
        returned = {"end": "done", "text": case["text"], "not_asked": len(trace) - len(used)}
    print(json.dumps({"given": given, "returned": returned}, sort_keys=True))
