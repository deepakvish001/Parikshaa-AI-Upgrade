import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    h = data[2:]
    order = sorted(range(1, n), key=lambda i: h[i] - h[i - 1])
    cuts = set(order[:k - 1])
    soil = 0
    top = 0
    for i in range(n):
        if i in cuts:
            top = 0
        top = max(top, h[i])
        soil += top - h[i]
    print(soil)


main()
