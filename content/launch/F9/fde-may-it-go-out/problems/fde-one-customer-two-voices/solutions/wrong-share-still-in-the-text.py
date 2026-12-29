import json
import hashlib


def which_sorter(message, plan):
    if message["customer"] is None:
        return "old"
    customer = message["customer"].strip().upper()
    if customer in {c.strip().upper() for c in plan["always_old"]}:
        return "old"
    if customer in {c.strip().upper() for c in plan["always_new"]}:
        return "new"
    text = plan["release"] + ":" + customer + ":" + str(message["share"])
    number = int(hashlib.sha256(text.encode()).hexdigest()[:8], 16) % 10000
    return "new" if number < message["share"] else "old"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([which_sorter(m, case["plan"]) for m in case["messages"]]))


main()
