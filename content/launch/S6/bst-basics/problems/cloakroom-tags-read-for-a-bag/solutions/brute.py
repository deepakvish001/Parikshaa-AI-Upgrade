import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    x = int(data[-1])
    level = [0] * (n + 1)
    level[1] = 1
    todo = [1]
    for u in todo:
        for c in (left[u], right[u]):
            if c:
                level[c] = level[u] + 1
                todo.append(c)
    for i in range(1, n + 1):
        if val[i] == x:
            print(1, level[i])
            return
    best = 0
    below = [(val[i], i) for i in range(1, n + 1) if val[i] < x]
    above = [(val[i], i) for i in range(1, n + 1) if val[i] > x]
    if below:
        best = max(best, level[max(below)[1]])
    if above:
        best = max(best, level[min(above)[1]])
    print(0, best)


main()
