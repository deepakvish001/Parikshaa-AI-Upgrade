import json
from collections import Counter


def score_patient(patient, shop, rules):
    points = rules["points"]
    holders = {f: Counter(c[f] for c in shop) for f in points}

    def score(customer):
        total = 0
        for f, (agree, differ) in points.items():
            if patient[f] is None or customer[f] is None:
                continue
            if patient[f] != customer[f]:
                total += differ
            elif holders[f][patient[f]] <= rules["common"]:
                total += agree
        return total

    scored = [(score(c), c["id"]) for c in shop]
    best = max(s for s, _ in scored)
    sure = [i for s, i in scored if s >= rules["same_at"]]
    if sure:
        return {"verdict": "same", "ids": [next(i for s, i in scored if s == best)], "best": best}
    maybe = sorted((x for x in scored if x[0] >= rules["ask_at"]), key=lambda x: -x[0])
    return {"verdict": "ask" if maybe else "new", "ids": [i for _, i in maybe], "best": best}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        for patient in case["patients"]:
            got = score_patient(patient, case["shop"], case["rules"])
            print(json.dumps({"patient": patient["id"], "verdict": got["verdict"], "ids": got["ids"], "best": got["best"]}, sort_keys=True))


main()
