import re
import sys


def grouped(digits):
    if len(digits) <= 3:
        return digits
    parts = [digits[-3:]]
    rest = digits[:-3]
    while rest:
        parts.append(rest[-2:])
        rest = rest[:-2]
    return ",".join(reversed(parts))


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        text = lines[i] if i < len(lines) else ""
        print(re.sub(r"Rs ([0-9]+)", lambda m: "Rs " + grouped(m.group(1)), text))


main()
