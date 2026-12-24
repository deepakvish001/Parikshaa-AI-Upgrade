import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        a, r, n, m = data[1 + 4 * c:5 + 4 * c]
        today, total = a % m, 0
        for _ in range(n):
            total = (total + today) % m
            today = today * r % m
        print(total)


main()
