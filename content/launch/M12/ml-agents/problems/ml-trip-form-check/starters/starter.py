import sys
import numpy as np
import json


def check_form(form, call):
    return []


def main():
    rows = sys.stdin.read().split("\n")
    for c in range(int(rows[0])):
        faults = check_form(json.loads(rows[1 + 2 * c]), json.loads(rows[2 + 2 * c]))
        print(len(faults))
        for name, fault in faults:
            print(name, fault)


main()
