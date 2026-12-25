import sys


def find_garbled(d, y):
    # Return (hour, true value) of the changed reading, or (0, 0). y[0] is the reading of hour 1.
    p = 998244353
    order = d + 1
    inverse = [0, 1] + [0] * order
    for i in range(2, order + 1):
        inverse[i] = p - (p // i) * inverse[p % i] % p
    choose = [1] * (order + 1)
    for t in range(order):
        choose[t + 1] = choose[t] * (order - t) % p * inverse[t + 1] % p
    first = second = 0
    for t in range(order + 1):
        coefficient = choose[t] if (order - t) % 2 == 0 else p - choose[t]
        first = (first + coefficient * y[t]) % p  # viz: add
        second = (second + coefficient * y[t + 1]) % p
    if first == 0 and second == 0:
        return 0, 0
    hour = (second * (d + 3) - first) * pow(second - first, p - 2, p) % p
    if hour <= d + 2:
        coefficient = choose[hour - 1] if (order - hour + 1) % 2 == 0 else p - choose[hour - 1]
        error = first * pow(coefficient, p - 2, p) % p
    else:
        error = second
    return hour, (y[hour - 1] - error) % p


def main():
    data = sys.stdin.read().split()
    print(*find_garbled(int(data[0]), [int(v) for v in data[1:]]))


main()
