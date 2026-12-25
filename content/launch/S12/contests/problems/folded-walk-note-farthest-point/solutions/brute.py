import sys


def main():
    note = sys.stdin.read().strip()
    note = re.sub(r"(\d+)([NSEW])", lambda m: m.group(2) * int(m.group(1)), note)
    group = re.compile(r"(\d*)\(([NSEW]*)\)")
    while "(" in note:
        note = group.sub(lambda m: m.group(2) * int(m.group(1) or 1), note)
    x = y = best = 0
    for ch in note:
        x += (ch == "E") - (ch == "W")
        y += (ch == "N") - (ch == "S")
        best = max(best, abs(x) + abs(y))
    print(best, x, y)


import re

main()
