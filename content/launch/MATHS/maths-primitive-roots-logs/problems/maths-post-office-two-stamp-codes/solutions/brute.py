import sys


def main():
    p, k, m, a, b = map(int, sys.stdin.read().split())
    found = [x for x in range(p) if pow(x, k, p) == a and pow(x, m, p) == b]
    print(len(found))
    if found:
        print(*found)


main()
