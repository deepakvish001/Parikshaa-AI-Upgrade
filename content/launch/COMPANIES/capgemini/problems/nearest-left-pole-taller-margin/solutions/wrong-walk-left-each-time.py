import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    h = data[2:]
    answer = []
    for i in range(n):
        found = 0
        for j in range(i - 1, -1, -1):
            if h[j] >= h[i] + d:
                found = j + 1
                break
        answer.append(found)
    print(*answer)


main()
