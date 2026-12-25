import json
import re
import sys


def whole_value(t):
    s = t.strip(" ")
    if re.fullmatch(r"0x[0-9e]+", s):
        return float(int(s[2:], 16))
    if re.fullmatch(r"[+-]?([0-9]+(\.[0-9]*)?|\.[0-9]+)(e[+-]?[0-9]+)?", s):
        return float(s)
    return None


def main():
    lines = sys.stdin.read().split("\n")
    for row in lines[1 : int(lines[0]) + 1]:
        text = json.loads(row)
        if text.strip(" ") == "":
            print("blank")
            continue
        n = whole_value(text)
        if n is not None and n >= 0 and n == int(n):
            print("ok", int(n))
            continue
        head = re.match(r" *([+-]?)([0-9]+)", text)
        if head and (head.group(1) != "-" or int(head.group(2)) == 0):
            print("check", int(head.group(2)))
        else:
            print("reject")


main()
