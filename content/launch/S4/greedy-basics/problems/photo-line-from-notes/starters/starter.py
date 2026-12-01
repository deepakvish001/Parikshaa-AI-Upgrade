import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + 2 * n:2]]
    k = [int(x) for x in data[2:2 + 2 * n:2]]
    line = []   # TODO: the ids (1-based), front to back
    sys.stdout.write(" ".join(map(str, line)) + "\n")


main()
