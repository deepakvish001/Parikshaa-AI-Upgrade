import sys


def best_pay(n, gap, start, end, pay, way):
    order = sorted(range(n), key=lambda i: end[i])
    ends = [[], []]
    tops = [[0], [0]]
    answer = 0
    for i in order:
        w = way[i]
        same = tops[w][bisect_right(ends[w], start[i])]
        other = tops[1 - w][bisect_right(ends[1 - w], start[i] - gap)]
        total = max(same, other) + pay[i]
        ends[w].append(end[i])
        tops[w].append(max(tops[w][-1], total))  # viz: take
        answer = max(answer, total)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, gap = data[0], data[1]
    print(best_pay(n, gap, data[2::4], data[3::4], data[4::4], data[5::4]))


from bisect import bisect_right
main()
