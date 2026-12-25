import sys


def split_weights(n, d):
    # Return a string of 'L' and 'R' for the weights 1, 3, ..., 2n-1, or "-1".
    total = n * n
    if abs(d) > total or (total + d) % 2:
        return "-1"
    left = (total + d) // 2
    if left == 2 or left == total - 2:
        return "-1"
    pans = ["R"] * n
    for i in range(n - 1, -1, -1):
        w = 2 * i + 1
        if w <= left and left - w != 2:  # viz: weigh
            pans[i] = "L"
            left -= w
    return "".join(pans)


def main():
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        print(split_weights(int(data[2 * case + 1]), int(data[2 * case + 2])))


main()
