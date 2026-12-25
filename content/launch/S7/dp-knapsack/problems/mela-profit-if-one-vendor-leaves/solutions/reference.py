import sys


def best_without(n, W, width, fee):
    from array import array
    from operator import add

    def with_item(old, w, f):
        if w > W:
            return old
        return old[:w] + [a if a > b + f else b + f for a, b in zip(old[w:], old)]

    row = [0] * (W + 1)
    before = []
    for i in range(n):
        before.append(array("i", row))
        row = with_item(row, width[i], fee[i])
    after = [0] * (W + 1)
    answers = [0] * n
    for i in range(n - 1, -1, -1):
        answers[i] = max(map(add, before[i], after[::-1]))  # viz: skip
        after = with_item(after, width[i], fee[i])
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_without(data[0], data[1], data[2::2], data[3::2]))


main()
