import json


def find_customer(patient, shop):
    # TODO: phone, then email, then name and city
    return {"how": "new", "ids": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        for patient in case["patients"]:
            got = find_customer(patient, case["shop"])
            print(json.dumps({"patient": patient["id"], "how": got["how"], "ids": got["ids"]}, sort_keys=True))


main()
