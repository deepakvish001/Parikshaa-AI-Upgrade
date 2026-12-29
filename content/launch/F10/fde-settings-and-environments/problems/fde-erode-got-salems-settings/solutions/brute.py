import json


def flat(tree, before, out):
    if before:
        out[before] = {} if type(tree) is dict else tree
    if type(tree) is dict:
        for k, v in tree.items():
            flat(v, before + (k,), out)
    return out


def build(table):
    root = {}
    for path in sorted(table, key=len):
        at = root
        for k in path[:-1]:
            at = at[k]
        at[path[-1]] = {} if table[path] == {} else table[path]
    return root


def full(common, own):
    table = flat(common, (), {})
    for path, v in flat(own, (), {}).items():
        section = type(v) is dict
        if section and type(table.get(path)) is dict:
            continue
        for p in [p for p in table if p[:len(path)] == path]:
            del table[p]
        if v is not None:
            table[path] = v
    return build(table)


for _ in range(int(input())):
    text = input()
    case = json.loads(text)
    done = {h["name"]: full(case["common"], h["own"]) for h in case["hospitals"]}
    print(json.dumps({"common": json.loads(text)["common"], "hospitals": done}, sort_keys=True))
