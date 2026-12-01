import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    words = [t.decode() for t in data[1:1 + n]]
    families, largest = 0, 0
    # TODO: group the words into shift families
    print(families, largest)


main()
