import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    g = [[int(v) for v in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]   # g[row][col], 0-based
    ans = 0
    # TODO: count the blocks whose total profit is k
    print(ans)


main()
