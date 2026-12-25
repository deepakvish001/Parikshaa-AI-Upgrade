import sys


def main():
    s = sys.stdin.read().split()[0]
    spots = [i for i, c in enumerate(s) if not c.isdigit()]
    found = set()
    for bits in range(1 << len(spots)):
        code = list(s.lower())
        for j, i in enumerate(spots):
            if bits >> j & 1:
                code[i] = code[i].upper()
        found.add("".join(code))
    for code in sorted(found):
        print(code)


main()
