import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, p = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    b = [int(x) for x in data[3 + n:3 + n + m]]
    c = [int(x) for x in data[3 + n + m:3 + n + m + p]]
    # TODO: find the smallest gap and the chosen prices x, y, z
    best, x, y, z = 0, 0, 0, 0
    sys.stdout.write(f"{best}\n{x} {y} {z}\n")


main()
