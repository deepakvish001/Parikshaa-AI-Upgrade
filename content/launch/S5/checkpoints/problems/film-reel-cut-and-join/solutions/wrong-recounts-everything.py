import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    reel = [(i + 1, data[2 + i]) for i in range(n)]
    out = []
    for cut in data[2 + n:]:
        reel = [frame for frame in reel if frame[0] != cut]
        out.append(sum(1 for i in range(1, len(reel)) if reel[i][1] == reel[i - 1][1]))
    print(*out)


main()
