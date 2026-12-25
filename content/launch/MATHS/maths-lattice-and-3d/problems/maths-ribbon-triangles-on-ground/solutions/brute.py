import sys


def main():
    n, m = map(int, sys.stdin.read().split())
    pegs = [(x, y) for x in range(n + 1) for y in range(m + 1)]
    total = 0
    for i, (ax, ay) in enumerate(pegs):
        for j in range(i + 1, len(pegs)):
            ux, uy = pegs[j][0] - ax, pegs[j][1] - ay
            for k in range(j + 1, len(pegs)):
                if ux * (pegs[k][1] - ay) != uy * (pegs[k][0] - ax):
                    total += 1
    print(total % (10**9 + 7))


main()
