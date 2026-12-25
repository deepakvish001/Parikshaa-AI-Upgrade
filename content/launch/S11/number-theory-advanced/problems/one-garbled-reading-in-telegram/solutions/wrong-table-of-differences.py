import sys


def main():
    data = sys.stdin.read().split()
    d = int(data[0])
    y = [int(v) for v in data[1:]]
    p = 998244353
    row = y[:]
    for _ in range(d + 1):
        row = [(row[i + 1] - row[i]) % p for i in range(len(row) - 1)]
    first, second = row
    if first == 0 and second == 0:
        print(0, 0)
        return
    hour = (second * (d + 3) - first) * pow(second - first, p - 2, p) % p
    order = d + 1
    error = second
    if hour <= d + 2:
        choose = 1
        for t in range(hour - 1):
            choose = choose * (order - t) % p * pow(t + 1, p - 2, p) % p
        if (order - hour + 1) % 2:
            choose = p - choose
        error = first * pow(choose, p - 2, p) % p
    print(hour, (y[hour - 1] - error) % p)


main()
