import sys
import itertools


def main():
    n, d = map(int, sys.stdin.read().split())
    for letters in itertools.product("()", repeat=2 * n):
        depth = 0
        for c in letters:
            depth += 1 if c == "(" else -1
            if depth < 0 or depth > d:
                break
        else:
            if depth == 0:
                print("".join(letters))


main()
