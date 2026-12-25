import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    song = data[2:2 + n]
    phrase = data[2 + n:]
    out = []
    for s in range(n - m + 1):
        total = 0
        for j in range(m):
            total += abs(song[s + j] - phrase[j])
        out.append(total)
    print(*out)


main()
