import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n = next(data)
    duties = [(next(data), next(data)) for _ in range(n)]
    answers = []
    for _, end in duties:
        best, best_start = -1, None
        for number, (start, _) in enumerate(duties, 1):
            if start >= end and (best_start is None or start < best_start):
                best, best_start = number, start
        answers.append(best)
    print(*answers)


main()
