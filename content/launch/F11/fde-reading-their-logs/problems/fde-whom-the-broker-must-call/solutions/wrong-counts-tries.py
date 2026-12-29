import json


def whom_to_call(tries):
    through = {(r["client"], r["order"]) for r in tries if r["result"] == "ok"}
    lost = {}
    for r in tries:
        key = (r["client"], r["order"])
        if r["client"] is None or key in through:
            continue
        lost.setdefault(r["client"], set()).add(r["order"])
    calls = [{"client": c, "orders": sorted(orders)} for c, orders in lost.items()]
    failed = {}
    for r in tries:
        if r["client"] in lost and r["order"] in lost[r["client"]]:
            failed[r["client"]] = failed.get(r["client"], 0) + 1
    calls.sort(key=lambda x: (-failed[x["client"]], x["client"]))
    return calls


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(whom_to_call(case["tries"]), sort_keys=True))


main()
