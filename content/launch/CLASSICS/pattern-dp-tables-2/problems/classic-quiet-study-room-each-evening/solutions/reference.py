import sys


def least_noise(noise):
    # noise[i][j] is the noise of room j on evening i. Return the smallest total.
    best, second, room = 0, 0, -1
    for row in noise:
        low, low2, at = float("inf"), float("inf"), -1
        for j, value in enumerate(row):
            carry = second if j == room else best
            total = value + carry  # viz: seat
            if total < low:
                low, low2, at = total, low, j
            elif total < low2:
                low2 = total
        best, second, room = low, low2, at
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    noise = [data[2 + i * m:2 + (i + 1) * m] for i in range(n)]
    print(least_noise(noise))


main()
