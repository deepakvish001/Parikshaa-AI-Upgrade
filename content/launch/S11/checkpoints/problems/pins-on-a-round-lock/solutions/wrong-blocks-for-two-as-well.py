import sys


def fewest_taps(n, k, pins):
    # pins[i] is 'U' or 'D', clockwise on a circle. Return the fewest taps, or -1.
    if k == 1:
        if n % 2 == 1:
            return -1
        wrong = sum(1 for i in range(n) if (pins[i] == "U") != (i % 2 == 0))
        return min(wrong, n - wrong)
    start = -1
    for i in range(n):
        if pins[i] != pins[i - 1]:
            start = i
            break
    if start < 0:
        return (n + k - 1) // k
    taps = 0
    length = 0
    for step in range(n):
        i = (start + step) % n
        length += 1
        if pins[(i + 1) % n] != pins[i]:
            taps += length // k  # viz: block
            length = 0
    return taps


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(fewest_taps(n, k, data[2]))


main()
