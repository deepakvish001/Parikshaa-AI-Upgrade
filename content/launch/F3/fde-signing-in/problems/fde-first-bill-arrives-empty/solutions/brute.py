import json


def diary(case):
    good, used, posts = True, 0, 0
    statuses, ledger = [], []
    for bill in case["bills"]:
        if bill["drop"]:
            good = False
        posts += 1
        accepted = good
        if not good:
            got = case["renewals"][min(used, len(case["renewals"]) - 1)]
            used += 1
            if got != "none":
                posts += 1
                good = accepted = got == "ok"
        status = bill["status"] if accepted else 401
        statuses.append(status)
        if status == 201:
            ledger.append(bill["text"])
    return {"statuses": statuses, "ledger": ledger, "posts": posts, "renewals": used}


for _ in range(int(input())):
    print(json.dumps(diary(json.loads(input())), sort_keys=True))
