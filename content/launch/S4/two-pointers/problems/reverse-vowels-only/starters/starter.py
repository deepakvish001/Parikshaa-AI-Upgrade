import sys


def solve(n, s):
    # TODO: s is the sign as a string of n letters. Return the sign with only its vowels
    # (a e i o u, small and capital) in reverse order.
    return ""


def main():
    data = sys.stdin.read().split()
    sys.stdout.write(str(solve(int(data[0]), data[1])) + "\n")


main()
