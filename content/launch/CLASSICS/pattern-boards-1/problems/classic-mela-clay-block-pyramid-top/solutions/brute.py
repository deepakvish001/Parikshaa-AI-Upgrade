import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    above = {}
    for rule in data[2:]:
        above.setdefault(rule[:2], []).append(rule[2])
    rows = {data[0]}
    for size in range(len(data[0]) - 1, 0, -1):
        higher = set()
        for row in rows:
            choices = [above.get(row[i:i + 2], []) for i in range(size)]
            for combo in product(*choices):
                higher.add("".join(combo))
        rows = higher
    print("YES" if rows else "NO")


main()
