import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    songs = list(range(1, n + 1))
    for k in data[2:2 + q]:
        chosen = songs[k - 1]
        songs = [chosen] + [s for s in songs if s != chosen]
    print(*songs)


main()
