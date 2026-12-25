import sys


def main():
    s = sys.stdin.read().strip()
    words = {""}
    for ch in s:
        words |= {word + ch for word in words}
    print((len(words) - 1) % 998244353)


main()
