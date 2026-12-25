import re
import sys

def tidy(line):
    new, hidden = re.subn(r"(?<![0-9])[0-9]{8}([0-9]{2})(?![0-9])", r"XXXXXXXX\1", line)
    new = re.sub(r" {2,}", " ", new)
    return new, hidden


def main():
    data = sys.stdin.read().split("\n")
    for i in range(int(data[0])):
        new, hidden = tidy(data[1 + i])
        print(f"{hidden} [{new}]")


main()
