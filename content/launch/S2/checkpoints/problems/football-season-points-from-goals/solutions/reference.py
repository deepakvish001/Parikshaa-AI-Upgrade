import sys


def season_points(our, their):
    points = 0
    for i in range(len(our)):
        if our[i] > their[i]:  # viz: match
            points += 3
        elif our[i] == their[i]:
            points += 1
    return points


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(season_points(data[1:n + 1], data[n + 1:2 * n + 1]))


main()
