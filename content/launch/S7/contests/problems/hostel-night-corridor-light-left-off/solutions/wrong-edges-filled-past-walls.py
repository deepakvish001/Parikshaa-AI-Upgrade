import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    g = data[2:]
    mod = 1000000007
    dp = [[[0, 0] for _ in range(c)] for _ in range(r)]
    for i in range(r):
        for j in range(c):
            s = g[i][j] == "S"
            if i == 0 or j == 0:
                if g[i][j] != "#":
                    seen = sum(ch == "S" for ch in g[0][:j + 1]) if i == 0 else sum(g[k][0] == "S" for k in range(i + 1))
                    dp[i][j][seen % 2] = 1
                continue
            if g[i][j] == "#":
                continue
            for p in range(2):
                dp[i][j][p ^ s] = (dp[i - 1][j][p] + dp[i][j - 1][p]) % mod
    print(dp[r - 1][c - 1][0])


main()
