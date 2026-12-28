import sys
import unicodedata

import numpy as np


def same_name_groups(names):
    seen = {}
    first = []
    for number, name in enumerate(names, 1):
        key = unicodedata.normalize("NFKC", name)
        if key not in seen:
            seen[name] = number
        first.append(seen.get(key, number))
    return len(seen), first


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
