import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    W, H, a, b, k = data[:5]
    taps = [(data[5 + 2 * i], data[6 + 2 * i]) for i in range(k)]
    total = 0
    for left in range(1, W - a + 2):
        for low in range(1, H - b + 2):
            inside = 0
            for x, y in taps:
                if left <= x < left + a and low <= y < low + b:
                    inside += 1
            if inside >= 2:
                total += 1
    print(total)


main()
