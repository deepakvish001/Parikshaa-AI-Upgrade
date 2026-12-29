import json
import re


def faults(text):
    try:
        r = json.loads(text)
    except ValueError:
        r = None
    if type(r) is not dict:
        return ["reply: must be one JSON object"]
    good = {
        "kind: must be flight, train or hotel": r.get("kind") in ("flight", "train", "hotel"),
        "city: must be a text": type(r.get("city")) is str and r["city"].strip() != "",
        "travellers: must be a whole number from 1 to 9": type(r.get("travellers")) is int and r["travellers"] in range(1, 10),
        "date: must look like 2027-03-14": type(r.get("date")) is str and re.fullmatch("[0-9]{4}-[0-9]{2}-[0-9]{2}", r["date"]) is not None,
    }
    return [line for line, fine in good.items() if not fine]


for _ in range(int(input())):
    case = json.loads(input())
    replies, told = [case["first"]], [[]]
    left = {k: list(v) for k, v in case["fixes"].items()}
    while len(replies) < case["max_tries"]:
        told.append(faults(replies[-1]))
        names = [e.split(":")[0] for e in told[-1]]
        new = {n: left[n].pop(0) if len(left[n]) > 1 else left[n][0] for n in names if n in left}
        if names == ["reply"]:
            replies.append(new.get("reply", replies[-1]))
        else:
            replies.append(json.dumps({**json.loads(replies[-1]), **new}))
    ends = [faults(r) for r in replies]
    k = ends.index([]) if [] in ends else len(ends) - 1
    answer = {"request": json.loads(replies[k]) if ends[k] == [] else None, "errors": ends[k]}
    print(json.dumps({"answer": answer, "told": told[:k + 1]}, sort_keys=True))
