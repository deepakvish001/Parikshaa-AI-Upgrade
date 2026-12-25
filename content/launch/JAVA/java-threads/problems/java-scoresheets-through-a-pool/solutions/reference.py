import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, res = 1, []
    for _ in range(data[0]):
        m = data[p]
        balls = data[p + 1:p + 1 + m]
        p += 1 + m
        res.append(-1 if -1 in balls else sum(balls))
    print(*res)
    print(0)


main()
