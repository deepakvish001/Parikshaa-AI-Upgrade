import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, B = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: the highest level x such that every section can reach x with at most B bags
    print(ans)


main()
