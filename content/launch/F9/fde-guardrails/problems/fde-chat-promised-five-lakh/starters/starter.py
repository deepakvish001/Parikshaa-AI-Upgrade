import json
import re
from decimal import Decimal


def unbacked(reply, facts):
    # TODO: find the amounts and times that the facts do not back
    return []


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(unbacked(c["reply"], c["facts"]), sort_keys=True))


main()
