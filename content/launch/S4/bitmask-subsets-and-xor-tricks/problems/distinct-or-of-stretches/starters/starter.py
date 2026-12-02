import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    answer = 0   # TODO: the number of different ORs over all stretches a[l..r]
    print(answer)


main()
