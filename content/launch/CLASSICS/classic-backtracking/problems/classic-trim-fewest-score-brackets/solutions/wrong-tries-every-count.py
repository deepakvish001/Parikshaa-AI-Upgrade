import sys
from itertools import combinations


def balanced(text):
    depth = 0
    for ch in text:
        depth += (ch == "(") - (ch == ")")
        if depth < 0:
            return False
    return depth == 0


def main():
    s = sys.stdin.readline().strip()
    places = [i for i, ch in enumerate(s) if ch in "()"]
    for gone in range(len(places) + 1):
        found = set()
        for drop in combinations(places, gone):
            skip = set(drop)
            text = "".join(ch for i, ch in enumerate(s) if i not in skip)
            if balanced(text):
                found.add(text)
        if found:
            print(len(found))
            print("\n".join(sorted(found)))
            return


main()
