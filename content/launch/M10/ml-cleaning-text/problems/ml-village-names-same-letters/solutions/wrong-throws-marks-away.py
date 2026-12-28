import sys
import unicodedata

import numpy as np


def same_name_groups(names):
    seen = {}
    first = []
    for number, name in enumerate(names, 1):
        key = "".join(c for c in unicodedata.normalize("NFKD", name) if unicodedata.category(c) != "Mn")
        if key not in seen:
            seen[key] = number
        first.append(seen[key])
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
