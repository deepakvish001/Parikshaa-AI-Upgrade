import sys


def song_at(n, d, t):
    r = (t - 1) % sum(d)
    i = 0
    while r >= d[i]:
        r -= d[i]  # viz: skip
        i += 1
    return i + 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(song_at(data[0], data[2:], data[1]))


main()
