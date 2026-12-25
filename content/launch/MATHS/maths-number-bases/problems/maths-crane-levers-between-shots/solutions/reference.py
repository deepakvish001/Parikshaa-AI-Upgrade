import sys


def total_clicks(b, x):
    # x lists the shot positions in order. Return the total number of clicks.
    old = [0] * 64
    total = 0
    for value in x:
        for i in range(64):
            digit = value % b
            value = (value - digit) // (-b)
            total += abs(digit - old[i])  # viz: lever
            old[i] = digit
            if value == 0 and not any(old[i + 1:]):
                break
    return total


def main():
    data = sys.stdin.read().split()
    b, n = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    print(total_clicks(b, x))


main()
