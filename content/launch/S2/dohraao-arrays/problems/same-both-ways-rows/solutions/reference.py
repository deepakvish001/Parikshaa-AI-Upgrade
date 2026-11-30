import sys


def count_same_rows(g, n, m):
    # A row reads the same both ways when every box j matches its mirror box m - 1 - j.
    count = 0
    for r in range(n):
        same = True
        for j in range(m // 2):
            if g[r][j] != g[r][m - 1 - j]:  # viz: pair
                same = False
                break
        if same:
            count += 1  # viz: count
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    pos = 2
    for _ in range(n):
        g.append([int(x) for x in data[pos:pos + m]])
        pos += m
    sys.stdout.write(str(count_same_rows(g, n, m)) + "\n")


main()
