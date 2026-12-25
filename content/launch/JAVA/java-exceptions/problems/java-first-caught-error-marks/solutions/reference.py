import re
import sys


def main():
    data = sys.stdin.read().split()
    total = 0
    for word in data[1:1 + int(data[0])]:
        if re.fullmatch(r"[+-]?[0-9]+", word) and -2147483648 <= int(word) <= 2147483647:
            print("mark", int(word))
            total += int(word)
        else:
            print("skip", word)
    print("total", total)


main()
