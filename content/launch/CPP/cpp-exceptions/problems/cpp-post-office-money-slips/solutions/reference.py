import re
import sys


def main():
    lines = sys.stdin.read().split("\n")
    total = 0
    for i in range(int(lines[0])):
        slip = lines[i + 1] if i + 1 < len(lines) else ""
        found = re.match(r"[ \t\n\v\f\r]*[+-]?[0-9]+", slip)
        if not found:
            print("no number")
            continue
        value = int(found.group())
        if not -2147483648 <= value <= 2147483647:
            print("too big")
        elif found.end() < len(slip):
            print(f"extra {len(slip) - found.end()}")
        else:
            total += value
            print(f"ok {value}")
    print(f"total {total}")


main()
