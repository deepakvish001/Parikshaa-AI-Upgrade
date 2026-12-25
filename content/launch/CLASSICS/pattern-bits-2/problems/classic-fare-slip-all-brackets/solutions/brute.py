import sys
import re
from itertools import permutations


def main():
    parts = re.findall(r"\d+|[+*-]", sys.stdin.read().strip())
    numbers = [int(x) for x in parts[0::2]]
    signs = parts[1::2]
    found = {}
    for order in permutations(range(len(signs))):
        items = [(str(x), x) for x in numbers]
        left = list(range(len(signs)))
        for chosen in order:
            at = left.index(chosen)
            left.pop(at)
            (s, a), (t, b) = items[at], items[at + 1]
            sign = signs[chosen]
            value = a + b if sign == "+" else a - b if sign == "-" else a * b
            items[at:at + 2] = [("(" + s + sign + t + ")", value)]
        found[items[0][0]] = items[0][1]
    print(*sorted(found.values()))


main()
