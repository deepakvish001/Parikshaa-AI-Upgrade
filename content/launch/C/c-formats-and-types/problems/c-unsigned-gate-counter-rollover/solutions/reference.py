import sys


def main():
    values = list(map(int, sys.stdin.read().split()))
    n, shown = values[0], values[1]
    turns = 0
    people = 0
    for size in values[2:2 + n]:
        people += size
        shown += size
        if shown > 0xFFFFFFFF:
            shown -= 1 << 32
            turns += 1
    print(shown, turns, people)


main()
