import json
import re
from decimal import Decimal


def unbacked(reply, facts):
    money = {"": 1, "lakh": 100000, "crore": 10000000}
    hours = {"hour": 1, "day": 24, "week": 168}
    found = re.compile(r"(?:Rs|₹) ?([0-9][0-9,]*(?:\.[0-9]+)?)(?: (lakh|crore)s?\b)?|\b([0-9]+) (hour|day|week)s?\b")
    out = []
    for sentence in re.split(r"(?<=[.?!]) ", reply.replace("Rs.", "Rs")):
        if sentence.endswith("?"):
            continue
        for amount, unit, count, span in found.findall(sentence):
            if amount:
                key, value = "rupees", int(Decimal(amount.replace(",", "")) * money[unit])
            else:
                key, value = "hours", int(count) * hours[span]
            if value not in facts[key]:
                out.append({key: value})
    return out


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(unbacked(c["reply"], c["facts"]), sort_keys=True))


main()
