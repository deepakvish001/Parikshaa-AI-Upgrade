import json


def put(plan, path, value):
    key = path[0]
    if len(path) == 1:
        if key in plan and not isinstance(plan[key], dict) and plan[key] == value:
            return plan
        child = value
    else:
        if key in plan and not isinstance(plan[key], dict):
            return plan
        old = plan.get(key, {})
        child = put(old, path[1:], value)
        if child is old:
            return plan
    res = dict(plan)
    res[key] = child
    return res


def drop(plan, path):
    key = path[0]
    if key not in plan:
        return plan
    if len(path) == 1:
        res = dict(plan)
        del res[key]
        return res
    if not isinstance(plan[key], dict):
        return plan
    child = drop(plan[key], path[1:])
    if child is plan[key]:
        return plan
    res = dict(plan)
    res[key] = child
    return res


def objects(x, into):
    into[id(x)] = x
    for v in x.values():
        if isinstance(v, dict):
            objects(v, into)
    return into


def main():
    versions = [json.loads(input())]
    for _ in range(int(input())):
        w = input().split()
        old = versions[int(w[1])]
        if w[0] == "show":
            print(json.dumps(old, separators=(",", ":")))
            continue
        path = w[2].split(".")
        new = put(old, path, int(w[3])) if w[0] == "set" else drop(old, path)
        versions.append(new)
        print("new", len(set(objects(new, {})) - set(objects(old, {}))))


main()
