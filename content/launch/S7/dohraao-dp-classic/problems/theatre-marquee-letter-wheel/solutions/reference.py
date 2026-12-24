import sys


def cheapest_board(K, a, b):
    row = [j * K for j in range(len(b) + 1)]
    for i, x in enumerate(a, 1):
        new = [i * K]
        for j, y in enumerate(b):
            d = abs(ord(x) - ord(y))
            turn = row[j] + (d if d < 13 else 26 - d)
            add = min(row[j + 1], new[j]) + K
            new.append(turn if turn < add else add)
        row = new  # viz: tile
    return row[-1]


def main():
    data = sys.stdin.read().split()
    print(cheapest_board(int(data[0]), data[1], data[2]))


main()
