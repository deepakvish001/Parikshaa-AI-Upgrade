import sys
import numpy as np
import json


def check_form(form, call):
    fits = {"int": (int,), "number": (int, float), "text": (str,), "flag": (bool,)}
    faults = []
    for box in form:
        name = box["name"]
        if name not in call:
            if box["must"]:
                faults.append((name, "missing"))
            continue
        value = call[name]
        if not isinstance(value, fits[box["type"]]):
            faults.append((name, "type"))
        elif box["type"] in ("int", "number"):
            low = -np.inf if box["low"] is None else box["low"]
            high = np.inf if box["high"] is None else box["high"]
            if value < low or value > high:
                faults.append((name, "range"))
        elif box["words"] is not None and value not in box["words"]:
            faults.append((name, "word"))
    known = {box["name"] for box in form}
    faults += [(name, "unknown") for name in call if name not in known]
    return faults


def main():
    rows = sys.stdin.read().split("\n")
    for c in range(int(rows[0])):
        faults = check_form(json.loads(rows[1 + 2 * c]), json.loads(rows[2 + 2 * c]))
        print(len(faults))
        for name, fault in faults:
            print(name, fault)


main()
