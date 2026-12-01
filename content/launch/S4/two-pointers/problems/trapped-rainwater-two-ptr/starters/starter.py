import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]   # h[0..n-1]: column 1 is h[0]
    water = 0
    # TODO: add up the water that stands above every column
    sys.stdout.write(str(water) + "\n")


main()
