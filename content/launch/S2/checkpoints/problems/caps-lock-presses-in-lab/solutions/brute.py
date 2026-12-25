import sys


def main():
    word = sys.stdin.read().split()[0]
    bits = [0] + [1 if c.isupper() else 0 for c in word]
    print(sum(a != b for a, b in zip(bits, bits[1:])))


main()
