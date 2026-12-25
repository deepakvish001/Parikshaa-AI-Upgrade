import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    ways = 0
    for mask in range(1 << (n - 1)):
        start = 0
        fine = True
        for i in range(n):
            if i == n - 1 or mask >> i & 1:
                flight = a[start:i + 1]
                top = max(flight)
                if flight[0] != top and flight[-1] != top:
                    fine = False
                start = i + 1
        if fine:
            ways += 1
    print(ways % 1000000007)


main()
