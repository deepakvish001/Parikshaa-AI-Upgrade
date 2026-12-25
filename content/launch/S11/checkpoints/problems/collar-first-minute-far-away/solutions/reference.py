import sys


def first_far_minute(d, s):
    # Return the first minute with |x| + |y| >= d, or -1.
    x = y = 0
    path = []
    for j, c in enumerate(s, 1):
        x += (c == "E") - (c == "W")
        y += (c == "N") - (c == "S")
        if abs(x) + abs(y) >= d:
            return j
        path.append((x, y))
    if x == 0 and y == 0:
        return -1
    n = len(s)
    day, best = 2 * d + 1, -1
    for j, (px, py) in enumerate(path, 1):
        far = abs(px + (day - 1) * x) + abs(py + (day - 1) * y)  # viz: try
        if far >= d:
            low, high = 1, day - 1
            while low < high:
                mid = (low + high) // 2
                if abs(px + mid * x) + abs(py + mid * y) >= d:
                    high = mid
                else:
                    low = mid + 1
            day, best = low, low * n + j
    return best


def main():
    data = sys.stdin.read().split()
    print(first_far_minute(int(data[0]), data[1]))


main()
