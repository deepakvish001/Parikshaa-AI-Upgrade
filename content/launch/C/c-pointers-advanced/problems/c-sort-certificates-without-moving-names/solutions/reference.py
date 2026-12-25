import sys


def main():
    words = sys.stdin.read().split()
    n = int(words[0])
    ranked = [(words[1 + i], -(i + 1)) for i in range(n)]
    ranked.sort()
    print(" ".join(str(-number) for _, number in ranked))


main()
