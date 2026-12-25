import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1:]
    meetings = [(i, j) for i in range(n) for j in range(i + 1, n)]
    left = s[:]
    book = [["."] * n for _ in range(n)]
    best = [None, None]

    def go(k, even):
        if best[0] is not None and even >= best[0]:
            return
        if k == len(meetings):
            if not any(left):
                best[0] = even
                best[1] = ["".join(r) for r in book]
            return
        i, j = meetings[k]
        for x in (2, 0, 1):
            if left[i] >= x and left[j] >= 2 - x:
                left[i] -= x
                left[j] -= 2 - x
                book[i][j], book[j][i] = str(x), str(2 - x)
                go(k + 1, even + (x == 1))
                left[i] += x
                left[j] += 2 - x

    go(0, 0)
    if best[0] is None:
        print(-1)
    else:
        print(best[0])
        print("\n".join(best[1]))


main()
