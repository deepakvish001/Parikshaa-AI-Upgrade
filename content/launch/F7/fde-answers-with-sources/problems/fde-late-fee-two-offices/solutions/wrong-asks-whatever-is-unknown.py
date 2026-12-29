import json
from itertools import product

RANK = {"senate": 0, "exam office": 1, "college": 2}
FACTS = ["campus", "course", "level"]


def settle(claims, student):
    def deciding(facts):
        fit = [c for c in claims if all(facts[k] == v for k, v in c["only"].items())]
        top = min((RANK[c["office"]] for c in fit), default=None)
        fit = [c for c in fit if RANK[c["office"]] == top]
        most = max((len(c["only"]) for c in fit), default=0)
        return [c for c in fit if len(c["only"]) == most]

    choices = []
    for fact in FACTS:
        if student[fact] is not None:
            choices.append([student[fact]])
        else:
            choices.append(sorted({c["only"][fact] for c in claims if fact in c["only"]}) + [None])

    fees, sources = {}, set()
    for who in product(*choices):
        winners = deciding(dict(zip(FACTS, who)))
        fees[who] = sorted({c["fee"] for c in winners})
        sources |= {c["source"] for c in winners}

    for at, fact in enumerate(FACTS):
        if len(choices[at]) > 1 and len(fees) > 1:
            return {"ask": fact}
        for who in fees:
            twin = who[:at] + (choices[at][0],) + who[at + 1:]
            if fees[who] != fees[twin]:
                return {"ask": fact}
    return {"fees": next(iter(fees.values())), "sources": sorted(sources)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(settle(case["claims"], case["student"]), sort_keys=True))


main()
