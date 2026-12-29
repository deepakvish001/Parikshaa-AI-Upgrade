import json


def whom_to_call(tries):
    last = {(r["client"], r["order"]): r["result"] for r in tries}
    through = {k for k, result in last.items() if result == "ok"}
    lost = {}
    for r in tries:
        key = (r["client"], r["order"])
        if r["client"] is None or key in through:
            continue
        lost.setdefault(r["client"], set()).add(r["order"])
    calls = [{"client": c, "orders": sorted(orders)} for c, orders in lost.items()]
    calls.sort(key=lambda x: (-len(x["orders"]), x["client"]))
    return calls


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(whom_to_call(case["tries"]), sort_keys=True))


main()
