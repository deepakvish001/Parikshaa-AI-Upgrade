import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    xs = [int(v) for v in data[1:1 + 2 * n:2]]   # x of each post
    ys = [int(v) for v in data[2:2 + 2 * n:2]]   # y of each post
    # TODO: count the different wire directions over all pairs of posts
    count = 0
    print(count)


main()
