import sys


def main():
    data = sys.stdin.read().split()
    n, m, w = map(int, data[:3])
    a, b = data[3], data[4]
    x, y = n, m
    while y:
        x, y = y, x % y
    for t in range(n * m // x):
        if all(a[(t + k) % n] == b[(t + k) % m] for k in range(w)):
            print(t)
            return
    print(-1)


main()
