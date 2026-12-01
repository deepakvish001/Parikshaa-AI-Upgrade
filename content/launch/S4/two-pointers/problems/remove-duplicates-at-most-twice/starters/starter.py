import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:1 + n]]
    w = 0
    # TODO: keep each card number at most 2 times, in place, in order; w = entries kept
    sys.stdout.write(str(w) + "\n" + " ".join(map(str, c[:w])) + "\n")


main()
