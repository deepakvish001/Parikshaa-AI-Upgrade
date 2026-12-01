import sys
from operator import add


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    g = [[int(v) for v in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
    ans = 0
    for top in range(n):
        col = [0] * m   # col[c] = sum of column c over the rows top..bot
        for bot in range(top, n):
            col = list(map(add, col, g[bot]))
            # count the column stretches of col whose total is k
            seen = {0: 1}   # prefix total -> how many prefixes so far have it
            pre = 0
            for c in range(m):
                pre += col[c]
                ans += seen.get(pre - k, 0)
                seen[pre] = seen.get(pre, 0) + 1   # viz: col
    print(ans)


main()
