import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:]]
    total = 0
    for i in range(n):
        left = 0
        for j in range(i + 1, n):
            left ^= a[j - 1]
            right = 0
            for r in range(j, n):
                right ^= a[r]
                if right > left:
                    total += 1
    print(total)


main()
