import sys


def cheapest_mats(floor, price):
    n = len(floor)
    far = 10**12
    memo = {}

    def go(pos, depth):
        if pos == n * n:
            return 0
        key = depth * 64 + pos
        if key in memo:
            return memo[key]
        r, c = divmod(pos, n)
        if (depth >> (2 * c)) & 3:
            best = go(pos + 1, depth - (1 << (2 * c)))  # viz: skip
        else:
            best = far
            if floor[r][c] != "x":
                best = go(pos + 1, depth)  # viz: bare
            add = 0
            for k in range(1, 4):
                e = c + k - 1
                if r + k > n or e >= n or (depth >> (2 * e)) & 3:
                    break
                if any(floor[i][j] == "#" for i in range(r, r + k) for j in range(c, c + k)):
                    break
                if price[k - 1]:
                    add = (k - 1) << (2 * c)
                    for j in range(c + 1, c + k):
                        add += k << (2 * j)
                    best = min(best, price[k - 1] + go(pos + 1, depth + add))  # viz: mat
        memo[key] = best
        return best

    answer = go(0, 0)
    return -1 if answer >= far else answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(cheapest_mats(data[4:4 + n], [int(x) for x in data[1:4]]))


main()
