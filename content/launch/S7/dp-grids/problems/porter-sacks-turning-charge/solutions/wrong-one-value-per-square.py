import sys


def cheapest_carry(crowd, turn):
    # crowd[i][j] is the square in row i, column j. Return the smallest total cost.
    m = len(crowd[0])
    big = 10 ** 12
    down = [big] * m
    right = [big] * m
    for i, row in enumerate(crowd):
        for j in range(m):
            if i == 0 and j == 0:
                new_down = new_right = 0
            else:
                new_down = min(down[j], right[j] + turn)
                new_right = min(right[j - 1], down[j - 1] + turn) if j > 0 else big
            low = min(new_down, new_right)
            down[j] = low + row[j] if new_down == low else big
            right[j] = low + row[j] if new_right == low else big
    return min(down[-1], right[-1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, turn = data[0], data[1], data[2]
    crowd = [data[3 + i * m: 3 + (i + 1) * m] for i in range(n)]
    print(cheapest_carry(crowd, turn))


main()
