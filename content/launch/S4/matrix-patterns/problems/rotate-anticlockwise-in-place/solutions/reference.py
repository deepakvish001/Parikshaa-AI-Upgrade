import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [[int(x) for x in data[1 + i * n:1 + (i + 1) * n]] for i in range(n)]
    # Step 1: transpose in place. Swap each pair above the diagonal (j > i) once.
    for i in range(n):
        for j in range(i + 1, n):
            a[i][j], a[j][i] = a[j][i], a[i][j]  # viz: swap
    # Step 2: reverse every column = reverse the order of the rows (swap row top with row bot).
    top, bot = 0, n - 1
    while top < bot:
        a[top], a[bot] = a[bot], a[top]  # viz: rows
        top += 1
        bot -= 1
    sys.stdout.write("\n".join(" ".join(map(str, row)) for row in a) + "\n")


main()
