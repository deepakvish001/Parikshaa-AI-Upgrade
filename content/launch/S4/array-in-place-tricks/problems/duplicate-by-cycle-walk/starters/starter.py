import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 2]]   # a[0..n], every value in 1..n
    ans = 0   # TODO: the token number that appears more than once
    sys.stdout.write(f"{ans}\n")


main()
