import sys


def first_clash(first, second):
    # Return the 1-based index of the first clashing entry, or 0.
    n = len(first)
    where = [0] * (n + 1)
    for i in range(n):
        where[second[i]] = i
    stack = []
    wall = -1
    for k in range(n):
        p = where[first[k]]
        while stack and stack[-1] < p:
            wall = stack.pop()
        if p < wall or k <= wall:
            return k + 1
        stack.append(p)
    return 0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(first_clash(data[1 : n + 1], data[n + 1 :]))


main()
