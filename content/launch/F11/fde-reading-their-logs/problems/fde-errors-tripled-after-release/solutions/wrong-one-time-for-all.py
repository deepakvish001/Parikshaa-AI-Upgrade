import json
from collections import Counter


def compare_release(servers, requests, least):
    before, after = Counter(), Counter()
    for r in requests:
        start = min((s for s in servers.values() if s is not None), default="99")
        side = after if r["at"] >= start else before
        side[r["code"]] += 1
    all_before, all_after = sum(before.values()), sum(after.values())
    worse = []
    for code, a in after.items():
        b = before[code]
        if code is not None and a >= least and a * all_before > 2 * b * all_after:
            worse.append({"code": code, "before": b, "after": a})
    worse.sort(key=lambda w: (-w["after"], w["code"]))
    return {"before": all_before, "after": all_after, "worse": worse}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare_release(case["servers"], case["requests"], case["least"]), sort_keys=True))


main()
