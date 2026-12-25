import sys


def once_only(ids, queries):
    count = {}
    once = 0
    left, right = 0, 0
    answers = [0] * len(queries)

    def change(x, by):
        nonlocal once
        c = count.get(x, 0)
        once += (c + by == 1) - (c == 1)
        count[x] = c + by

    for j in sorted(range(len(queries)), key=lambda j: queries[j]):
        l, r = queries[j]
        while right < r:
            change(ids[right], 1)
            right += 1
        while left > l - 1:
            left -= 1
            change(ids[left], 1)
        while right > r:
            right -= 1
            change(ids[right], -1)
        while left < l - 1:
            change(ids[left], -1)
            left += 1
        answers[j] = once
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[:2]
    queries = [(d[n + 2 + 2 * i], d[n + 3 + 2 * i]) for i in range(q)]
    print("\n".join(map(str, once_only(d[2:n + 2], queries))))


main()
