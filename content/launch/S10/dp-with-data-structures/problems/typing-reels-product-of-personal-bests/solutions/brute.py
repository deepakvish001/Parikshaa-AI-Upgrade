import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(x) for x in data[1:n + 1]]
    total = 0
    for mask in range(1, 1 << n):
        best, points = 0, 1
        for i in range(n):
            if mask >> i & 1 and s[i] > best:
                best = s[i]
                points *= s[i]
        total += points
    print(total % 1000000007)


main()
