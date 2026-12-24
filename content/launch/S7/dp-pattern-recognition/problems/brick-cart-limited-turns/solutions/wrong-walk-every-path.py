import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[0], data[1], data[2]
    yard = [data[3 + i * c:3 + (i + 1) * c] for i in range(r)]
    best = [-1]

    def go(i, j, last, turns, total):
        if turns > k:
            return
        if i == r - 1 and j == c - 1:
            best[0] = max(best[0], total)
            return
        if i + 1 < r:
            go(i + 1, j, "D", turns + (last == "R"), total + yard[i + 1][j])
        if j + 1 < c:
            go(i, j + 1, "R", turns + (last == "D"), total + yard[i][j + 1])

    go(0, 0, "", 0, yard[0][0])
    print(best[0])


main()
