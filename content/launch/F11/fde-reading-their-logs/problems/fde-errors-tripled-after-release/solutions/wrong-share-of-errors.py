import json
from collections import Counter


def compare_release(servers, requests, least):
    before, after = Counter(), Counter()
    for r in requests:
        start = servers[r["server"]]
        side = after if start is not None and r["at"] >= start else before
        side[r["code"]] += 1
    all_before, all_after = sum(before.values()), sum(after.values())
    bad_before, bad_after = all_before - before[None], all_after - after[None]
    worse = []
    for code, a in after.items():
        b = before[code]
        if code is not None and a >= least and all_before > 0 and (b == 0 or a * bad_before > 2 * b * bad_after):
            worse.append({"code": code, "before": b, "after": a})
    worse.sort(key=lambda w: (-w["after"], w["code"]))
    return {"before": all_before, "after": all_after, "worse": worse}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(compare_release(case["servers"], case["requests"], case["least"]), sort_keys=True))


main()
