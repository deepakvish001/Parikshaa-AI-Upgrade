import sys


def solve(n, k):
    # TODO: return the number of best code lists for n students and k switches, modulo 10^9 + 7.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = [str(solve(int(data[1 + 2 * c]), int(data[2 + 2 * c]))) for c in range(t)]
    # TODO: print one line per fair.


main()
