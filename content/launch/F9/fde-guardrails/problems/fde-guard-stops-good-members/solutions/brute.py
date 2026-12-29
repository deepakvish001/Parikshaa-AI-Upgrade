import json


def cost(c, without):
    good = bad = 0
    for m in c["messages"]:
        fired = [r for r in m["stopped_by"] if r != without]
        if m["good"] and fired:
            good += 1
        if not m["good"] and not fired:
            bad += 1
    return good, bad, good * c["good_cost"] + bad * c["bad_cost"]


for _ in range(int(input())):
    c = json.loads(input())
    good, bad, now = cost(c, None)
    best, name = 0, None
    for r in sorted(c["rules"]):
        less = now - cost(c, r)[2]
        if less > best:
            best, name = less, r
    print(json.dumps({"good_stopped": good, "bad_missed": bad, "switch_off": name, "saving": best}, sort_keys=True))
