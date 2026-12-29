import json


def in_address(value):
    plain = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_.-~"
    return "".join(chr(b) if b < 128 and chr(b) in plain else "%%%02X" % b for b in value.encode("utf-8"))


def clean(line, forms):
    pieces = []
    for i in range(len(line)):
        for f in forms:
            if line[i:i + len(f)] == f:
                pieces.append([i, i + len(f)])
    joined = []
    for a, b in sorted(pieces):
        if joined and a <= joined[-1][1]:
            joined[-1][1] = max(joined[-1][1], b)
        else:
            joined.append([a, b])
    for a, b in reversed(joined):
        line = line[:a] + "***" + line[b:]
    return line


for _ in range(int(input())):
    case = json.loads(input())
    forms = []
    for name, v in case["settings"].items():
        if v and any(name.endswith(e) for e in ("_password", "_secret", "_token", "_key")):
            forms += [v, in_address(v)]
    print(json.dumps([clean(x, forms) for x in case["lines"]]))
