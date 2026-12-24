import sys


def main():
    data = sys.stdin.read().split()
    k, a, b = int(data[0]), data[1], data[2]
    best = 0
    for i in range(len(a)):
        for j in range(len(b)):
            odd = length = 0
            while i + length < len(a) and j + length < len(b):
                if a[i + length] != b[j + length]:
                    odd += 1
                    if odd > k:
                        break
                length += 1
            best = max(best, length)
    print(best)


main()
