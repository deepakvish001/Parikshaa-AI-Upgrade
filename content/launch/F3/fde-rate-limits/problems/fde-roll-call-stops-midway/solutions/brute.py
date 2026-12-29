import json


def header(reply, wanted):
    for name, value in reply["headers"].items():
        if len(name) == len(wanted) and all(a.upper() == b.upper() for a, b in zip(name, wanted)):
            return int(value)
    return None


def pause(reply):
    asked = header(reply, "retry-after")
    if asked is not None:
        return asked
    blocked = reply["status"] == 429
    if blocked or header(reply, "ratelimit-remaining") == 0:
        reset = header(reply, "ratelimit-reset")
        if reset is None:
            return 60 if blocked else 0
        theirs = header(reply, "server-time")
        gap = reset - (reply["got_at"] if theirs is None else theirs)
        return gap if gap > 0 else 0
    return 0


for _ in range(int(input())):
    print(json.dumps([pause(r) for r in json.loads(input())["replies"]]))
