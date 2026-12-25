import sys


def main():
    p, t = sys.stdin.read().split()
    n = len(t)
    ways = [1] + [0] * n
    for b in range(1, n + 1):
        for a in range(b):
            piece = t[a:b]
            if p.startswith(piece) or p.endswith(piece):
                ways[b] = (ways[b] + ways[a]) % 1000000007
    print(ways[n])


main()
