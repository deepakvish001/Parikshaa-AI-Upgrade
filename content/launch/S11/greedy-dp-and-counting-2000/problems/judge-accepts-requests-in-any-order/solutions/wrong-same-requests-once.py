import sys
from operator import mul


def total_held(T, l, r):
    mod = 1000000007
    n = len(l)
    inverse = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inverse[i] = (mod - mod // i) * inverse[mod % i] % mod
    starts = [[0] * (T + 2) for _ in range(T + 2)]
    ends = [[0] * (T + 2) for _ in range(T + 2)]
    n = len(set(zip(l, r)))
    for x, y in set(zip(l, r)):
        starts[x][y] += 1
        ends[y][x] += 1
    for x in range(1, T + 1):
        for y in range(1, T + 1):
            starts[x][y] += starts[x][y - 1]
        for y in range(T, 0, -1):
            ends[x][y] += ends[x][y + 1]
    ends_on = [list(column) for column in zip(*starts)]
    begins_at = [list(column) for column in zip(*ends)]
    inside = [[0] * (T + 2) for _ in range(T + 2)]
    for x in range(T, 0, -1):
        for y in range(1, T + 1):
            inside[x][y] = inside[x + 1][y] + starts[x][y]
    row = [[0] * (T + 2) for _ in range(T + 2)]
    column = [[0] * (T + 3) for _ in range(T + 2)]
    for length in range(1, T + 1):
        for L in range(1, T - length + 2):
            R = L + length - 1
            total = inside[L][R]
            value = 0
            if total:
                a = sum(map(mul, row[L][L - 1:R], ends_on[R][L:R + 1]))
                b = sum(map(mul, column[R][L + 1:R + 2], begins_at[L][L:R + 1]))
                value = (1 + (a + b) % mod * inverse[total]) % mod  # viz: block
            row[L][R] = value
            column[R][L] = value
    answer = row[1][T]
    for i in range(2, n + 1):
        answer = answer * i % mod
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    T, n = data[0], data[1]
    print(total_held(T, data[2:2 + 2 * n:2], data[3:3 + 2 * n:2]))


main()
