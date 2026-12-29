import json


def by_hand(case):
    rows = []
    for o in case["orders"]:
        row = {"no": o["no"], "name": "not found", "phone": None}
        if o["customer"] is None:
            row["name"] = "counter sale"
        for who, name, phone in case["customers"]:
            if who == o["customer"]:
                row["name"], row["phone"] = name, phone
        rows.append(row)
    return {"rows": rows}


for _ in range(int(input())):
    print(json.dumps(by_hand(json.loads(input())), sort_keys=True))
