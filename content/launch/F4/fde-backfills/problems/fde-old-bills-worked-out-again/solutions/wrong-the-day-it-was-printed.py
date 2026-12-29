import json


def go_over(orders, bills):
    def work_out(known, day, units):
        in_force = [o for o in known if o["from"] <= day]
        if not in_force:
            return None
        order = max(in_force, key=lambda o: (o["from"], o["signed"]))
        total, done = order["fixed"], 0
        for upto, price in order["slabs"]:
            end = units if upto is None else min(units, upto)
            total += (end - done) * price
            done = end
        return total

    out = []
    for bill in bills:
        known = [o for o in orders if o["signed"] <= bill["printed_on"]]
        then = work_out(known, bill["printed_on"], bill["units"])
        if then is None or then != bill["amount"]:
            out.append({"id": bill["id"], "due": "check"})
        else:
            now = work_out(orders, bill["printed_on"], bill["units"])
            out.append({"id": bill["id"], "due": now - bill["amount"]})
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(go_over(case["orders"], case["bills"]), sort_keys=True))


main()
