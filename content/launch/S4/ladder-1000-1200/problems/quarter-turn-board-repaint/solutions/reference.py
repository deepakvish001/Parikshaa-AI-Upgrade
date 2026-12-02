import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [row.decode() for row in data[1:1 + n]]
    # A quarter turn sends the square (i, j) to (j, n - 1 - i). Four turns bring it back, so the
    # squares fall into groups of 4: (i, j), (j, n-1-i), (n-1-i, n-1-j), (n-1-j, i).
    # Every square of a group must end up the same colour: repaint the minority of the group.
    # Each group of 4 is visited from all 4 of its squares, so the total is 4 times the answer.
    # The centre square of an odd board is its own group: ones is 0 or 4, so its cost is 0.
    total = 0
    for i in range(n):
        for j in range(n):
            ones = (g[i][j] == "1") + (g[j][n - 1 - i] == "1") + \
                (g[n - 1 - i][n - 1 - j] == "1") + (g[n - 1 - j][i] == "1")
            total += min(ones, 4 - ones)  # viz: cell
    print(total // 4)


main()
