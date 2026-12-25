import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    right = data[3:3 + n] if m > 1 else [""] * n
    down = data[len(data) - n + 1:] if n > 1 else []
    kind = [[0] * m for _ in range(n)]

    def fits(sign, a, b):
        return sign == "." or (a == b) == (sign == "=")

    def go(at, used):
        if at == n * m:
            return 1
        i, j = divmod(at, m)
        total = 0
        for x in range(min(used + 1, k)):
            if j and not fits(right[i][j - 1], kind[i][j - 1], x):
                continue
            if i and not fits(down[i - 1][j], kind[i - 1][j], x):
                continue
            kind[i][j] = x
            if x < used:
                total += go(at + 1, used)
            else:
                total += (k - used) * go(at + 1, used + 1)
        return total

    print(go(0, 0) % (10 ** 9 + 7))


main()
