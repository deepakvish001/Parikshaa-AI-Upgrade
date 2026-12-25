import re
import sys

def fill(line, values):
    # TODO: return (new_line, missing)
    return line, 0


def main():
    data = sys.stdin.read().split("\n")
    k, n = map(int, data[0].split())
    data += [""] * (k + n + 1)
    values = dict(data[1 + i].split("=", 1) for i in range(k))
    total = 0
    for i in range(n):
        new, missing = fill(data[1 + k + i], values)
        total += missing
        print(f"[{new}]")
    print(f"missing={total}")


main()
