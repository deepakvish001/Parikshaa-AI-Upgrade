import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    hives = [data[3 * i + 1:3 * i + 4] for i in range(n)]
    count = 0
    for i in range(n):
        x, y, s = hives[i]
        for j in range(i):
            u, v, t = hives[j]
            if max(abs(x - u), abs(y - v), abs(x - u + y - v)) <= s + t:
                count += 1
    print(count)


main()
