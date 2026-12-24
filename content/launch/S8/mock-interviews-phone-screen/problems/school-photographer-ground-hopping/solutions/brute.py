import sys


def main():
    data = sys.stdin.read().split()
    n, g = int(data[0]), int(data[1])
    games = sorted((int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n))
    chain = []
    for i in range(n):
        best = 1
        for j in range(i):
            if games[j][1] + g <= games[i][0]:
                best = max(best, chain[j] + 1)
        chain.append(best)
    print(max(chain))


main()
