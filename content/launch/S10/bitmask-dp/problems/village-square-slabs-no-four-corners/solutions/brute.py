import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    grid = data[2 : 2 + r]
    sys.setrecursionlimit(10000)
    stone = [[0 if grid[i][j] == "." else -1 for j in range(c)] for i in range(r)]

    def good():
        for i in range(r - 1):
            for j in range(c - 1):
                four = [stone[i][j], stone[i][j + 1], stone[i + 1][j], stone[i + 1][j + 1]]
                if -1 not in four and len(set(four)) == 4:
                    return False
        return True

    def fill(at, number):
        if at == r * c:
            return 1 if good() else 0
        i, j = divmod(at, c)
        if stone[i][j] != 0:
            return fill(at + 1, number)
        stone[i][j] = number
        ways = fill(at + 1, number + 1)
        for x, y in ((i, j + 1), (i + 1, j)):
            if x < r and y < c and stone[x][y] == 0:
                stone[x][y] = number
                ways += fill(at + 1, number + 1)
                stone[x][y] = 0
        stone[i][j] = 0
        return ways

    print(fill(0, 1) % 1000000007)


main()
