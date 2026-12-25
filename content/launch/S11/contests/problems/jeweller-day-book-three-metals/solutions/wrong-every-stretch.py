import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    answer = 0
    for i in range(n):
        g = s = c = 0
        for j in range(i, n):
            g += d[1 + 3 * j]
            s += d[2 + 3 * j]
            c += d[3 + 3 * j]
            if g >= s and s >= c:
                answer += 1
    print(answer)


main()
