import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    jodis = 0
    # TODO: count the different pairs of numbers {u, v}, u <= v, with u + v = t
    print(jodis)


main()
