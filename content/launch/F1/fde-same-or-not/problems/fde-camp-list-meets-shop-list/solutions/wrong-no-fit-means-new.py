import json


def find_customer(patient, shop):
    steps = [("phone", ["phone"]), ("email", ["email"]), ("name and city", ["name", "city"])]
    left, narrowed = shop, False
    for how, fields in steps:
        want = [patient[f] for f in fields]
        if None in want:
            continue
        fits = [c for c in left if [c[f] for f in fields] == want]
        if len(fits) == 1:
            return {"how": how, "ids": [fits[0]["id"]]}
        if fits or narrowed:
            left, narrowed = fits, len(fits) > 0
    if narrowed:
        return {"how": "ask", "ids": [c["id"] for c in left]}
    return {"how": "new", "ids": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        for patient in case["patients"]:
            got = find_customer(patient, case["shop"])
            print(json.dumps({"patient": patient["id"], "how": got["how"], "ids": got["ids"]}, sort_keys=True))


main()
