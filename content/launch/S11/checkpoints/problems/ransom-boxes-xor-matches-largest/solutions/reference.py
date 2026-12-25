import sys


def count_runs(n, a):
    # Return the number of runs whose XOR equals their largest number.
    first = [-1] * n
    last = [n] * n
    stack = []
    for i in range(n):
        while stack and a[stack[-1]] < a[i]:
            last[stack.pop()] = i
        first[i] = stack[-1] if stack else -1
        stack.append(i)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] ^ a[i]
    where = {}
    for i in range(n + 1):
        where.setdefault(prefix[i], []).append(i)
    empty = []
    total = 0
    for i in range(n):
        top = a[i]
        left, right = first[i], last[i]
        short_left = i - left <= right - i  # viz: pick
        if short_left:
            for start in range(left + 1, i + 1):
                places = where.get(prefix[start] ^ top, empty)
                total += bisect_right(places, right) - bisect_left(places, i + 1)
        else:
            for end in range(i + 1, right + 1):
                places = where.get(prefix[end] ^ top, empty)
                total += bisect_right(places, i) - bisect_left(places, left + 1)
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(count_runs(data[0], data[1:]))


from bisect import bisect_left, bisect_right
main()
