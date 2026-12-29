import json
import re

NUMBER = "(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])"
SHAPE = re.compile("(?:::ffff:)?(" + r"\.".join([NUMBER] * 4) + ")")


def bits(address):
    return "".join(format(int(p), "08b") for p in address.split("."))


def judge(c):
    way = [] if c["header"] is None else c["header"].split(",")
    way.append(c["peer"])
    if SHAPE.fullmatch(c["peer"]).group(1) not in c["proxies"]:
        way = [c["peer"]]
    while way:
        found = SHAPE.fullmatch(way[-1].strip(" "))
        if found and found.group(1) in c["proxies"]:
            way.pop()
        else:
            break
    if not way or not found:
        return {"client": None, "ok": False}
    client, ok = found.group(1), False
    for entry in c["allow"]:
        base, _, n = entry.partition("/")
        ok = ok or bits(client).startswith(bits(base)[:int(n) if n else 32])
    return {"client": client, "ok": ok}


for _ in range(int(input())):
    print(json.dumps(judge(json.loads(input())), sort_keys=True))
