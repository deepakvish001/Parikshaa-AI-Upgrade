import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k, S = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    a = [[int(data[4 + i * m + j]) for j in range(m)] for i in range(n)]   # a[i][j], 0-based
    count = 0
    # TODO: count the k x k squares whose total rent is at most S
    sys.stdout.write(f"{count}\n")


main()
