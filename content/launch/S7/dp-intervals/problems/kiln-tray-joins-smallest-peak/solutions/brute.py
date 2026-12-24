import sys


def best(p):
    if len(p) == 2:
        return 0
    answer = None
    for k in range(1, len(p) - 1):
        value = max(p[k - 1] * p[k] * p[k + 1], best(p[:k] + p[k + 1:]))
        if answer is None or value < answer:
            answer = value
    return answer


def main():
    data = sys.stdin.read().split()
    print(best([int(x) for x in data[1:]]))


main()
