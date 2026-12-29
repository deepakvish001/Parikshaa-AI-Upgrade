import json


def night_report(read, answers):
    last = {}
    for a in answers:
        last.setdefault(a["lot"], a)
    count = {"added": 0, "updated": 0, "same": 0, "refused": 0, "unanswered": 0}
    by_reason = {}
    for lot in read:
        a = last.get(lot)
        did = a["did"] if a else "unanswered"
        count[did] += 1
        if did == "refused":
            why = a.get("why") or "no reason given"
            by_reason.setdefault(why, []).append(lot)
    reasons = [[why, len(lots), lots[:3]] for why, lots in by_reason.items()]
    reasons.sort(key=lambda r: (-r[1], r[0]))
    if not read:
        verdict = "nothing read"
    elif count["added"] + count["updated"] + count["same"] == 0:
        verdict = "stopped"
    elif count["refused"] or count["unanswered"]:
        verdict = "look"
    else:
        verdict = "good"
    return {"read": len(read), **count, "reasons": reasons, "verdict": verdict}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(night_report(case["read"], case["answers"]), sort_keys=True))


main()
