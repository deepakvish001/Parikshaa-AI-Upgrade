import sys


def delivery_time(length, start, p, houses):
    # Return the expected number of minutes modulo 998244353.
    mod = 998244353
    ratio = (100 - p) * pow(p, -1, mod) % mod
    drift = 100 * pow(2 * p - 100, -1, mod) % mod
    power = [1] * (length + 1)
    for d in range(1, length + 1):
        power[d] = power[d - 1] * ratio % mod
    point = sorted(set(houses) | {start})
    k = len(point)
    gap = [(point[(i + 1) % k] - point[i]) % length for i in range(k)]
    left = [0] * k
    right = [0] * k
    for size in range(k - 1, 0, -1):
        new_left = [0] * k
        new_right = [0] * k
        for i in range(k):
            j = (i + size - 1) % k
            span = (point[j] - point[i]) % length
            before, after = gap[i - 1], gap[j]
            whole = before + span + after
            inv = pow(1 - power[whole], -1, mod)
            go_left, go_right = left[i - 1], right[i]
            x = 0.0
            for _ in range(whole - 1):
                x = p / (100.0 - (100 - p) * x)
            a = before
            front = (1 - power[a]) * inv % mod
            new_left[i] = ((whole * front - a) * drift + go_left + front * (go_right - go_left)) % mod  # viz: arc
            a = before + span
            front = (1 - power[a]) * inv % mod
            new_right[i] = ((whole * front - a) * drift + go_left + front * (go_right - go_left)) % mod
        left, right = new_left, new_right
    return left[point.index(start)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(delivery_time(data[0], data[1], data[2], data[4:4 + data[3]]))


main()
