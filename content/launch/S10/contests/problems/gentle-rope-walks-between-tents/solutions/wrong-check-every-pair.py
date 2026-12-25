import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:n + 1]]
    print(sum(1 for i in range(n) for j in range(i + 1, n) if abs(h[i] - h[j]) <= j - i))


main()
