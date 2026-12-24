import sys


def longest_stretch(reports):
    # each report is (len, start, end, best) of one block, in order
    answer = 0
    for i in range(len(reports)):
        answer = max(answer, reports[i][3])
        total = reports[i][2]
        for j in range(i + 1, len(reports)):
            total += reports[j][1]
            answer = max(answer, total)
            if reports[j][1] < reports[j][0]:
                break
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    reports = [tuple(data[i:i + 4]) for i in range(1, 4 * data[0] + 1, 4)]
    print(longest_stretch(reports))


main()
