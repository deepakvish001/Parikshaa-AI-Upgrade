import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best = 0    # TODO: the largest a[i] & a[j] over pairs i < j
    pairs = 0   # TODO: how many pairs reach it
    sys.stdout.write(f"{best} {pairs}\n")


main()
