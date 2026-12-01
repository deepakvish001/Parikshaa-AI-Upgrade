import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, P = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: the smallest whole minute T by which at least P batches are ready
    print(ans)


main()
