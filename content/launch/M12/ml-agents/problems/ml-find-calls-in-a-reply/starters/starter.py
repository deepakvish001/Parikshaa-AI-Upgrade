import sys
import numpy as np
import json
import re


def find_calls(text):
    return []


def main():
    rows = sys.stdin.read().split("\n")
    for r in range(int(rows[0])):
        calls = find_calls(json.loads(rows[1 + r]))
        print(len(calls))
        for name, args in calls:
            print(name, "broken" if args is None else json.dumps(args, sort_keys=True))


main()
