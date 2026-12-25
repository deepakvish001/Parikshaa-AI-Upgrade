import sys


def play(v, a, b):
    if a > b:
        return 0
    return max(v[a] - play(v, a + 1, b), v[b] - play(v, a, b - 1))


def main():
    data = sys.stdin.read().split()
    v = [int(x) for x in data[1:]]
    print(play(v, 0, len(v) - 1))


main()
