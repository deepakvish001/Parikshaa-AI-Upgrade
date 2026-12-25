import sys


def power_in_factorial(x, p):
    total = 0
    while x:
        x //= p
        total += x
    return total


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, limit, p, e = (int(x) for x in data[1 + 4 * i: 5 + 4 * i])
        whole = power_in_factorial(n, p)
        count = 0
        for k in range(limit + 1):
            if whole - power_in_factorial(k, p) - power_in_factorial(n - k, p) >= e:
                count += 1
        print(count)


main()
