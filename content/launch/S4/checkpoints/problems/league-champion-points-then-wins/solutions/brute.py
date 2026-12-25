import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rows = data[1:]
    table = []
    for i in range(n):
        wins = 0
        draws = 0
        for j in range(n):
            if rows[j][i] == "L":
                wins += 1
            if rows[j][i] == "D":
                draws += 1
        table.append((-(3 * wins + draws), -wins, i + 1))
    table.sort()
    print(table[0][2], -table[0][0])


main()
