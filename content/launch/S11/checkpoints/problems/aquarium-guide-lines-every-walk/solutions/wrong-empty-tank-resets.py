import sys


def guide_lines(tanks):
    n = len(tanks)
    total = 0
    last_pos = 0
    last_kind = ""
    for i, kind in enumerate(tanks, 1):
        if kind == ".":
            last_kind = ""
            continue
        starts = i - last_pos if kind == last_kind else i
        total += starts * (n - i + 1)  # viz: add
        last_pos = i
        last_kind = kind
    return total


def main():
    data = sys.stdin.read().split()
    print(guide_lines(data[1]))


main()
