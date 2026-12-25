import sys


def main():
    p, t = sys.stdin.read().split()
    n = len(t)
    ways = [1] + [0] * n
    for b in range(1, n + 1):
        for a in range(b):
            piece = t[a:b]
            times = p.startswith(piece) + p.endswith(piece)
            ways[b] = (ways[b] + times * ways[a]) % 1000000007
    print(ways[n])


main()
