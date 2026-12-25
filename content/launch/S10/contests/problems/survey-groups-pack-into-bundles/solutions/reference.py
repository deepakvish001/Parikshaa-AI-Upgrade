import sys


def base_digits(x, p, length):
    digits = []
    for _ in range(length):
        digits.append(x % p)
        x //= p
    return digits


def count_sizes(n, K, p, e):
    length = 0
    while p ** length <= n:
        length += 1
    if e >= length:
        return 0
    top = base_digits(n, p, length)
    cap = base_digits(K, p, length)
    ways = [[[0] * (e + 1) for _ in range(3)] for _ in range(2)]
    ways[0][1][0] = 1
    for i in range(length):
        a, h = top[i], cap[i]
        after = [[[0] * (e + 1) for _ in range(3)] for _ in range(2)]
        for borrow in range(2):
            for side in range(3):
                row = ways[borrow][side]
                if not any(row):
                    continue
                ranges = ((0, a - borrow, 0), (a - borrow + 1, p - 1, 1))
                for low, high, out in ranges:
                    if low > high:
                        continue
                    under = max(0, min(high, h - 1) - low + 1)  # viz: split
                    over = max(0, high - max(low, h + 1) + 1)
                    same = 1 if low <= h <= high else 0
                    for new_side, choices in ((0, under), (side, same), (2, over)):
                        if not choices:
                            continue
                        target = after[out][new_side]
                        for c, value in enumerate(row):
                            if value:
                                d = min(e, c + out)
                                target[d] += value * choices
        ways = after
    return ways[0][0][e] + ways[0][1][e]


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, K, p, e = (int(x) for x in data[1 + 4 * i: 5 + 4 * i])
        print(count_sizes(n, K, p, e))


main()
