import sys


def tallest_stack(n, w, c, h):
    # weight w[i], load limit c[i], height h[i]. Return the greatest tower height.
    big = 10**18
    total = sum(h)
    light = [0] + [big] * total
    reach = 0
    for i in sorted(range(n), key=lambda i: w[i] + c[i]):
        add, limit, rise = w[i], c[i], h[i]
        for height in range(reach, -1, -1):
            v = light[height]
            if v <= limit and v + add < light[height + rise]:
                light[height + rise] = v + add
        reach += rise  # viz: platform
    return max(x for x in range(total + 1) if light[x] < big)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(tallest_stack(data[0], data[1::3], data[2::3], data[3::3]))


main()
