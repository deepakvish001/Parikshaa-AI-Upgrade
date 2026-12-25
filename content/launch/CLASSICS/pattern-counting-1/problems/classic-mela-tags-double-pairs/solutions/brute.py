import sys


def solve(tags):
    if not tags:
        return True
    first = tags[0]
    for i in range(1, len(tags)):
        other = tags[i]
        if first == 2 * other or other == 2 * first:
            if solve(tags[1:i] + tags[i + 1:]):
                return True
    return False


def main():
    data = sys.stdin.read().split()
    print("YES" if solve([int(x) for x in data[1:]]) else "NO")


main()
