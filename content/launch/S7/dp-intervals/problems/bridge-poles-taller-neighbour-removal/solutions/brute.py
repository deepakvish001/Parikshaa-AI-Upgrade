import sys


def best(row):
    if len(row) == 2:
        return 0
    answer = None
    for i in range(1, len(row) - 1):
        value = row[i] * max(row[i - 1], row[i + 1]) + best(row[:i] + row[i + 1:])
        if answer is None or value < answer:
            answer = value
    return answer


def main():
    data = sys.stdin.read().split()
    print(best([int(x) for x in data[1:]]))


main()
