import sys


def find_codes(s):
    # SLOW: tries all 2^(n - 1) ways to cut the string into pieces (each gap cut or not),
    # keeps the ones with exactly 4 pieces, checks each piece, and sorts by the piece lengths.
    n = len(s)
    good = []
    for mask in range(1 << (n - 1)):
        pieces = []
        start = 0
        for gap in range(n - 1):
            if mask >> gap & 1:
                pieces.append(s[start:gap + 1])
                start = gap + 1
        pieces.append(s[start:])
        if len(pieces) != 4:
            continue
        if all(len(p) <= 3 and not (len(p) > 1 and p[0] == "0") and int(p) <= 255 for p in pieces):
            good.append(pieces)
    good.sort(key=lambda p: [len(x) for x in p])
    return [".".join(p) for p in good]


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        found = find_codes(data[1 + q])
        out.extend(found)
        out.append(str(len(found)))
    sys.stdout.write("\n".join(out) + "\n")


main()
