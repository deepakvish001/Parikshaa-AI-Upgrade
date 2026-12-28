import sys
import numpy as np
import json
import re


START = re.compile(r"@([a-z_]+)\{")


def body_end(text, at):
    depth, quoted = 0, False
    while at < len(text):
        c = text[at]
        if quoted:
            if c == "\\":
                at += 1
            elif c == '"':
                quoted = False
        elif c == '"':
            quoted = False
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return at
        at += 1
    return -1


def find_calls(text):
    calls = []
    start = START.search(text)
    while start:
        name, opens = start.group(1), start.end() - 1
        end = body_end(text, opens)
        args = None
        if end >= 0:
            try:
                args = json.loads(text[opens:end + 1])
            except ValueError:
                args = None
        calls.append((name, args))
        start = START.search(text, end + 1 if end >= 0 else opens + 1)
    return calls


def main():
    rows = sys.stdin.read().split("\n")
    for r in range(int(rows[0])):
        calls = find_calls(json.loads(rows[1 + r]))
        print(len(calls))
        for name, args in calls:
            print(name, "broken" if args is None else json.dumps(args, sort_keys=True))


main()
