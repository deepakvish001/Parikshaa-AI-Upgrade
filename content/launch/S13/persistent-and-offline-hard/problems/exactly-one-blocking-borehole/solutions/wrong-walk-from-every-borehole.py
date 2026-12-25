import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    d = data[1:]
    total = 0
    for i in range(n):
        low = d[i]
        a = b = 10**7
        for j in range(i + 1, n):
            x = d[j]
            if low < x < b:
                if x < a:
                    a, b = x, a
                else:
                    total += 1
                    b = x
    print(total)


main()
