import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, power = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    best = -1
    # TODO: the most points Arjun can have when he stops
    sys.stdout.write(str(best) + "\n")


main()
