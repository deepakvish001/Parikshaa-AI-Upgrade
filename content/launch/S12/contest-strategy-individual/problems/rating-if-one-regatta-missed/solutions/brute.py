import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start = data[:2]
    perf = data[2:]
    answer = []
    for skip in range(n):
        rating = start
        for i in range(n):
            if i != skip:
                rating = (3 * rating + perf[i]) // 4
        answer.append(rating)
    print(*answer)


main()
