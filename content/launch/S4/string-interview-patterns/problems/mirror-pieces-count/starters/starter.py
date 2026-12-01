import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()   # the bangle row: n lowercase letters
    total = 0
    # TODO: count every mirror piece, by position
    sys.stdout.write(f"{total}\n")


main()
