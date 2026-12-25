import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    h = data[1:n + 1]
    b = data[n + 1:]
    top = 0
    for mask in range(1, 1 << n):
        chosen = [i for i in range(n) if mask >> i & 1]
        if all(h[x] < h[y] for x, y in zip(chosen, chosen[1:])):
            top = max(top, sum(b[i] for i in chosen))
    print(top)


main()
