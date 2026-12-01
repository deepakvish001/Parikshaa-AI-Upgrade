import sys


def is_symmetric(g):
    # Return True if g[i][j] == g[j][i] for every i and j, else False.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = []
    k = 1
    for i in range(n):
        g.append([int(x) for x in data[k:k + n]])
        k += n
    sys.stdout.write("YES\n" if is_symmetric(g) else "NO\n")


main()
