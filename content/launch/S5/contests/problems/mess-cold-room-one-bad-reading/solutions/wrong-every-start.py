import sys


def main():
    data = sys.stdin.read().split()
    n, D = int(data[0]), int(data[1])
    temp = [int(x) for x in data[2:]]
    count = 0
    big = 10**7
    for left in range(n):
        a = b = -big
        c = d = big
        for right in range(left, n):
            x = temp[right]
            if x >= a:
                a, b = x, a
            elif x > b:
                b = x
            if x <= c:
                c, d = x, c
            elif x < d:
                d = x
            if right - left >= 2 and b - c > D and a - d > D:
                break
            count += 1
    print(count)


main()
