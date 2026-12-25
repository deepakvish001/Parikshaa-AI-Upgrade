import sys


def replay_songs(n, ks):
    songs = list(range(1, n + 1))
    for k in ks:
        chosen = songs[k - 1]
        for i in range(k - 1, 0, -1):
            songs[i] = songs[i - 1]  # viz: shift
        songs[0] = chosen  # viz: top
    return songs


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    print(*replay_songs(n, data[2:2 + q]))


main()
