import sys


def best(line):
    answer = len(line)
    for i in range(len(line) - 1):
        if abs(line[i] - line[i + 1]) <= 1:
            answer = min(answer, best(line[:i] + line[i + 2:]))
    return answer


def main():
    data = sys.stdin.read().split()
    print(best([int(x) for x in data[1:]]))


main()
