import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    crates = [0] * (n + 1)
    above = [(0, 0)] * (n + 1)
    for i in range(1, n + 1):
        crates[i], a, b = map(int, data[3 * i - 2:3 * i + 1])
        if a:
            above[a] = (i, 1)
        if b:
            above[b] = (i, 0)
    total = {}
    for i in range(1, n + 1):
        line, at = 0, i
        while at != 1:
            at, turn = above[at]
            line += turn
        total[line] = total.get(line, 0) + crates[i]
    print(len(total))
    print(*[total[d] for d in range(len(total))])


main()
