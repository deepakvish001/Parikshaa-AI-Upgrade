import sys


def diagonal_difference(g):
    # Wrong: forgets the absolute value, so when the other diagonal is bigger it prints a negative number.
    n = len(g)
    main_sum = 0
    other_sum = 0
    for i in range(n):
        main_sum += g[i][i]
        other_sum += g[i][n - 1 - i]
    return main_sum - other_sum


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = []
    k = 1
    for r in range(n):
        g.append([int(x) for x in data[k:k + n]])
        k += n
    print(diagonal_difference(g))


main()
