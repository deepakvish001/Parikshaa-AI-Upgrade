import json
from collections import Counter


def score_patient(patient, shop, rules):
    # TODO: add the points for every customer, then use the two limits
    return {"verdict": "new", "ids": [], "best": 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        for patient in case["patients"]:
            got = score_patient(patient, case["shop"], case["rules"])
            print(json.dumps({"patient": patient["id"], "verdict": got["verdict"], "ids": got["ids"], "best": got["best"]}, sort_keys=True))


main()
