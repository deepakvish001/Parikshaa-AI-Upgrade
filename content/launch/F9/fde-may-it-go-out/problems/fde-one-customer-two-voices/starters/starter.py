import json
import hashlib


def which_sorter(message, plan):
    customer = message["customer"]
    if customer in plan["always_new"]:
        return "new"
    if customer is None or customer in plan["always_old"]:
        return "old"
    text = "%s:%s:%s" % (plan["release"], message["id"], message["share"])
    number = int(hashlib.sha256(text.encode()).hexdigest()[:8], 16) % 10000
    return "new" if number <= message["share"] else "old"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([which_sorter(m, case["plan"]) for m in case["messages"]]))


main()
