import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    size = [0] * k
    total = [0] * k
    answer = 0
    for value in sorted(data[2:], reverse=True):
        g = min(range(k), key=lambda i: total[i] + (size[i] + 1) * value)
        answer += total[g] + (size[g] + 1) * value
        size[g] += 1
        total[g] += value
    print(answer)


main()
