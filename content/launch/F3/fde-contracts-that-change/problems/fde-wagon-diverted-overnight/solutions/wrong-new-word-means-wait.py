import json


def plan(events, lanes):
    where, strange = {}, {}
    for event in events:
        wagon = event["wagon"]
        status = event["status"].strip().upper()
        if status in lanes:
            where[wagon] = lanes[status]
        else:
            where[wagon] = "wait"
            strange.setdefault(status, {})[wagon] = True
    new = [{"status": s, "wagons": len(who), "first": next(iter(who))} for s, who in strange.items()]
    return {"lanes": where, "new": new}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan(case["events"], case["lanes"]), sort_keys=True))


main()
