import sys


def first_clash(first, second):
    # Return the 1-based index of the first clashing entry, or 0.
    n = len(first)
    where = [0] * (n + 1)
    for i in range(n):
        where[second[i]] = i
    used = [False] * (n + 1)
    stack = []
    wall = -1
    free = 0
    for k in range(n):
        p = where[first[k]]
        replay = []
        for j in range(k):
            q = where[first[j]]
            while replay and replay[-1] < q:
                replay.pop()
            replay.append(q)
        while stack and stack[-1] < p:
            wall = stack.pop()
        used[p] = True
        while used[free]:
            free += 1
        if free < wall:
            return k + 1
        stack.append(p)  # viz: open
    return 0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(first_clash(data[1 : n + 1], data[n + 1 :]))


main()
