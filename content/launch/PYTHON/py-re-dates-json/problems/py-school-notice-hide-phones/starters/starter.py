import re
import sys

def tidy(line):
    # TODO: return (new_line, hidden)
    return line, 0


def main():
    data = sys.stdin.read().split("\n")
    for i in range(int(data[0])):
        new, hidden = tidy(data[1 + i])
        print(f"{hidden} [{new}]")


main()
