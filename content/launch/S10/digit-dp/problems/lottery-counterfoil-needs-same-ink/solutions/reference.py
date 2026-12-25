import sys


def count_same_ink(n, k, w):
    # Return how many x in 1..n use the same ink as k * x.
    digits = [int(c) for c in str(n)][::-1]
    size = len(digits)
    states = {(0, 0): {0: 1}}
    total = 0
    for i in range(size):
        a = digits[i]
        following = {}
        for (carry, over), table in states.items():
            for d in range(10):
                value = k * d + carry
                delta = w[value % 10] - w[d]
                up = value // 10
                greater = over if d == a else (1 if d > a else 0)
                if d > 0 and (i + 1 < size or not greater):
                    rest, extra = up, delta
                    while rest:
                        extra += w[rest % 10]
                        rest //= 10
                    cnt = table.get(-extra, 0)
                    if cnt:
                        total += cnt  # viz: hit
                if i + 1 < size:
                    target = following.get((up, greater))
                    if target is None:
                        target = following[(up, greater)] = {}
                    for diff, ways in table.items():
                        key = diff + delta
                        target[key] = target.get(key, 0) + ways
        states = following
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_same_ink(data[0], data[1], data[2:12]))


main()
