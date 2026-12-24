import sys


def main():
    data = sys.stdin.read().split()
    w = [int(x) for x in data[1:]]
    work, run = 0, w[0]
    for x in w[1:]:
        run += x
        work += run
    print(work)


main()
