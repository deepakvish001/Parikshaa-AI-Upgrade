import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, L = int(data[0]), int(data[1])
    s = data[2].decode()
    answer = 0
    # TODO: count the different phrases of L notes that start at 2 or more places in s
    print(answer)


main()
