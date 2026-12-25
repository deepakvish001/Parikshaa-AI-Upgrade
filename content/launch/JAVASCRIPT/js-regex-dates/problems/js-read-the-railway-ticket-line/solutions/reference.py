import re
import sys


def main():
    lines = sys.stdin.read().split("\n")
    station = "([A-Z][A-Z][A-Z]?[A-Z]?)"
    pattern = re.compile("([0-9]{5}) ([A-Z][0-9][0-9]?)-([0-9][0-9]?) " + station + ">" + station)
    for text in lines[1:int(lines[0]) + 1]:
        m = pattern.fullmatch(text)
        if m:
            train, coach, seat, a, b = m.groups()
            print(train, coach, int(seat), a, b)
        else:
            print("INVALID")


main()
