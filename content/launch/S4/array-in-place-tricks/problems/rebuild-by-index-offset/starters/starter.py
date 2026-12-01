import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # a[i] = the seat the student in seat i moves to
    # TODO: turn a into b, where b[i] = a[a[i]]
    sys.stdout.write("\n")


main()
