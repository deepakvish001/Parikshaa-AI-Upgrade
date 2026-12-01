import sys


def is_symmetric(g):
    # Check each pair once: cell (i, j) above the diagonal against its partner (j, i) below it.
    n = len(g)
    for i in range(n):
        for j in range(i + 1, n):
            a = g[i][j]
            b = g[j][i]
            if a != b:  # viz: check
                return False
    return True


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
