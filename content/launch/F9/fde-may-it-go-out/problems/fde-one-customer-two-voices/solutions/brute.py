import json
from hashlib import sha256


def tidy(name):
    return name.strip().upper()


def starts_at(customer, plan):
    """The smallest share with which this customer gets the new version."""
    if customer is None:
        return 99999
    name = tidy(customer)
    for other in plan["always_old"]:
        if tidy(other) == name:
            return 99999
    for other in plan["always_new"]:
        if tidy(other) == name:
            return 0
    first = sha256((plan["release"] + ":" + name).encode()).digest()[:4]
    return int.from_bytes(first, "big") % 10000 + 1


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(["new" if m["share"] >= starts_at(m["customer"], case["plan"]) else "old" for m in case["messages"]]))
