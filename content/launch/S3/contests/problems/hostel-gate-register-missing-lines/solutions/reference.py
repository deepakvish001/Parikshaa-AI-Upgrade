import sys


def missing_lines(log):
    added = 0
    inside = True
    for ch in log:
        if (ch == "I") == inside:
            added += 1  # viz: gap
        inside = ch == "I"  # viz: move
    if not inside:
        added += 1
    return added


def main():
    print(missing_lines(sys.stdin.read().split()[0]))


main()
