import sys


def odd_seats(a):
    # Return a new list with the roll numbers at seats 1, 3, 5, ... (seat 1 is box 0).
    n = len(a)
    res = [0] * ((n + 1) // 2)
    # TODO: your code here
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    res = odd_seats(a)
    sys.stdout.write(" ".join(map(str, res)) + "\n")


main()
