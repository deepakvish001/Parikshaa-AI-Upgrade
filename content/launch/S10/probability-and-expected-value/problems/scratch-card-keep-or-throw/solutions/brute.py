import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    a = data[2:]
    value = 0.0
    for _ in range(k):
        new = sum(max(x, value) for x in a) / n
        if new == value:
            break
        value = new
    print(f"{value:.10f}")


main()
