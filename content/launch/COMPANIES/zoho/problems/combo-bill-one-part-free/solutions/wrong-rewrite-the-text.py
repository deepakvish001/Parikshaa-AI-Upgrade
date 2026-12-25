import sys


def value(part):
    total = 1
    for factor in part.split("*"):
        total *= int(factor)
    return total


def main():
    slip = sys.stdin.read().strip()
    inner = re.compile(r"\(([^()]*)\)")
    while True:
        found = inner.search(slip)
        if not found:
            break
        parts = [value(p) for p in found.group(1).split("+")]
        price = sum(parts)
        if len(parts) >= 3:
            price -= min(parts)
        slip = slip[:found.start()] + str(price) + slip[found.end():]
    print(sum(value(p) for p in slip.split("+")))


import re

main()
