import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, p, e = map(int, data[1 + 3 * i:4 + 3 * i])
        whole, value = 1, 1
        for k in range(n + 1):
            whole *= value
            value = value * (n - k) // (k + 1)
        power = 0
        while whole % p == 0:
            whole //= p
            power += 1
        print(power, whole % p ** e)


main()
