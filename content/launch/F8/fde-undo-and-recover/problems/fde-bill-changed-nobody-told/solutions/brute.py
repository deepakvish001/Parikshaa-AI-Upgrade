import json

for _ in range(int(input())):
    case = json.loads(input())
    bills, phones = dict(case["bills"]), {}
    for c in case["changes"]:
        bills[c["order"]] += c["add"]
        text = "{}: {} {}, bill {}".format(c["order"], c["what"], c["add"], bills[c["order"]])
        phones.setdefault(c["phone"], []).append(text)
    print(json.dumps({"bills": bills, "sms": phones, "extra": 0}, sort_keys=True))
