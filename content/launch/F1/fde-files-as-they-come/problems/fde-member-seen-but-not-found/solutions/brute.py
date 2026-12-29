import json


def seen(piece):
    out, gap = "", False
    for ch in piece:
        if ch in "\ufeff\u200b":
            continue
        if ch in " \t\u00a0\u202f":
            gap = True
            continue
        if gap and out:
            out += " "
        gap = False
        out += ch
    return out


for _ in range(int(input())):
    case = json.loads(input())
    members = {}
    for line in case["text"].split("\n"):
        if seen(line):
            at = line.index(",")
            members[seen(line[:at])] = seen(line[at + 1:])
    print(json.dumps({"members": members, "found": [members.get(code) for code in case["typed"]]}, sort_keys=True))
