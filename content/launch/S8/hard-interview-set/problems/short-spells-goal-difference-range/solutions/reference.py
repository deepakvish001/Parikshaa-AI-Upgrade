import sys
from bisect import bisect_left, bisect_right


def count_spells(d, K, L, R):
    prefix = [0]
    for x in d:
        prefix.append(prefix[-1] + x)
    values = sorted(set(prefix))
    size = len(values)
    tree = [0] * (size + 1)

    def add(value, by):
        at = bisect_left(values, value) + 1
        while at <= size:
            tree[at] += by
            at += at & -at

    def below(at):
        total = 0
        while at > 0:
            total += tree[at]
            at &= at - 1
        return total

    answer = 0
    add(0, 1)
    for j in range(1, len(prefix)):
        if j > K:
            add(prefix[j - K - 1], -1)
        found = below(bisect_right(values, prefix[j] - L)) - below(bisect_left(values, prefix[j] - R))
        answer += found  # viz: end
        add(prefix[j], 1)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_spells(data[4:], data[1], data[2], data[3]))


main()
