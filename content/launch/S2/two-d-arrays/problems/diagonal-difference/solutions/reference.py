import sys


def diagonal_difference(g):
    # main_sum walks g[i][i]; other_sum walks g[i][n - 1 - i]. One loop, one cell of each per row.
    n = len(g)
    main_sum = 0
    other_sum = 0
    for i in range(n):
        main_sum += g[i][i]  # viz: main
        other_sum += g[i][n - 1 - i]  # viz: other
    return abs(main_sum - other_sum)  # viz: answer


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
