import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    ans = 0
    # TODO: the largest total of the ledger after flipping at most 1 block
    print(ans)


main()
