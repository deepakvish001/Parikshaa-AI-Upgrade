import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:]
    mod = 1000000007
    ways = [0] * c
    for i in range(r):
        for j in range(c):
            a = ways[j] + (ways[j - 1] if j else 0)
            if i == 0 and j == 0:
                a = 1
            ways[j] = 0 if g[i][j] == "#" else a % mod
    total = ways[c - 1]
    print(total if not any("S" in row for row in g) else total * pow(2, mod - 2, mod) % mod)


main()
