import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()   # the chalk line: n lowercase letters
    count = 0
    # TODO: count the different mirror words (pieces that read the same backwards) in s
    print(count)


main()
