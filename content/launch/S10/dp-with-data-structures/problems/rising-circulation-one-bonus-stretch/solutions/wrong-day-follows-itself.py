import sys


def longest_rise(n, d, a):
    # a[0..n-1] are the sales. Return the most days that can be picked.
    values = sorted(set(a) | {v + d for v in a})
    rank = {v: i + 1 for i, v in enumerate(values)}
    size = len(values)
    before, inside, after = [0] * (size + 1), [0] * (size + 1), [0] * (size + 1)

    def below(tree, i):
        best = 0
        i -= 1
        while i:
            if tree[i] > best:
                best = tree[i]
            i &= i - 1
        return best

    def put(tree, i, length):
        while i <= size:
            if tree[i] < length:
                tree[i] = length
            i += i & -i

    answer = 0
    for value in a:
        low, high = rank[value], rank[value + d]
        first = below(before, low) + 1
        put(before, low, first)
        second = max(below(before, high), below(inside, high)) + 1
        third = max(below(inside, low), below(after, low)) + 1
        put(before, low, first)
        put(inside, high, second)
        put(after, low, third)
        answer = max(answer, first, second, third)  # viz: day
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_rise(data[0], data[1], data[2:]))


main()
