import sys
import re


def main():
    data = sys.stdin.read().split()
    total = 0
    bad = 0
    for s in data[1:1 + int(data[0])]:
        if re.fullmatch(r"[+-]?[0-9]+", s) and -2147483648 <= int(s) <= 2147483647:
            total += int(s)
        else:
            bad += 1
    print(total, bad)


main()
