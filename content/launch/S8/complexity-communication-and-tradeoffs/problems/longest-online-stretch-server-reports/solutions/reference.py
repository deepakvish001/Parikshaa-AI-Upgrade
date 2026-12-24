import sys


def longest_stretch(reports):
    # each report is (len, start, end, best) of one block, in order
    run = 0
    answer = 0
    for size, start, end, best in reports:
        answer = max(answer, run + start, best)  # viz: join
        run = run + size if start == size else end
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    reports = [tuple(data[i:i + 4]) for i in range(1, 4 * data[0] + 1, 4)]
    print(longest_stretch(reports))


main()
