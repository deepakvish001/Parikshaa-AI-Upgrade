import sys
import string


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    table = {}
    for group in (string.ascii_lowercase, string.ascii_uppercase, string.digits):
        r = k % len(group)
        for a, b in zip(group, group[r:] + group[:r]):
            table[a] = b
    print("".join(table.get(c, c) for c in data[1]))


main()
