import sys
import unicodedata


def pieces(ch):
    parts = unicodedata.decomposition(ch).split()
    if parts and parts[0].startswith("<"):
        parts = parts[1:]
    if not parts:
        return [ch]
    out = []
    for p in parts:
        out += pieces(chr(int(p, 16)))
    return out


def taken_apart(name):
    out = []
    for ch in name:
        out += pieces(ch)
    moved = True
    while moved:
        moved = False
        for i in range(len(out) - 1):
            a, b = unicodedata.combining(out[i]), unicodedata.combining(out[i + 1])
            if b != 0 and a > b:
                out[i], out[i + 1] = out[i + 1], out[i]
                moved = True
    return out


def same_name_groups(names):
    plain = [taken_apart(name) for name in names]
    first = []
    for i in range(len(names)):
        j = 0
        while plain[j] != plain[i]:
            j += 1
        first.append(j + 1)
    return sum(1 for i, f in enumerate(first) if f == i + 1), first


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n = int(rows[at])
        names = ["".join(chr(int(x, 16)) for x in row.split()) for row in rows[at + 1:at + 1 + n]]
        at += 1 + n
        different, first = same_name_groups(names)
        print(different)
        print(*first)


main()
