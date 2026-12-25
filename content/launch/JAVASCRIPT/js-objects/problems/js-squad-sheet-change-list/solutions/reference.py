import json


def canon(x):
    return json.dumps(x, sort_keys=True)


def diff(a, b, pre):
    res = []
    for k in a:
        if k not in b:
            res.append("- " + pre + k)
        elif isinstance(a[k], dict) and isinstance(b[k], dict):
            res += diff(a[k], b[k], pre + k + ".")
        elif canon(a[k]) != canon(b[k]):
            res.append("~ " + pre + k)
    res += ["+ " + pre + k for k in b if k not in a]
    return res


for _ in range(int(input())):
    a = json.loads(input())
    b = json.loads(input())
    res = diff(a, b, "")
    print(len(res))
    for row in res:
        print(row)
