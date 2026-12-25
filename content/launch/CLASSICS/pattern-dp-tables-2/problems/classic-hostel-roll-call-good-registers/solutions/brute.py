import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    out = []
    for value in data[1:]:
        total = 0
        for letters in product("PAL", repeat=int(value)):
            text = "".join(letters)
            if text.count("A") <= 1 and "LLL" not in text:
                total += 1
        out.append(total % 998244353)
    print(*out)


main()
