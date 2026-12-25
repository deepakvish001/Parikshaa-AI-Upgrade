import sys


def first_wrong(n, t, x, y):
    # entry i is (t[i], x[i], y[i]). Return the 1-based number of the first impossible one, or 0.
    last_t, last_x, last_y = 0, 0, 0
    for i in range(n):
        d = t[i] - last_t
        dx = abs(x[i] - last_x)
        dy = abs(y[i] - last_y)
        if dx > d or dy > d or (d - dx) % 2 or (d - dy) % 2:  # viz: check
            return i + 1
        last_t, last_x, last_y = t[i], x[i], y[i]
    return 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(first_wrong(n, data[1::3], data[2::3], data[3::3]))


main()
