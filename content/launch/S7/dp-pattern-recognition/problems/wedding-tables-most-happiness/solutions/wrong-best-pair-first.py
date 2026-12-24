import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    like = [data[2 + i * n:2 + (i + 1) * n] for i in range(n)]
    group = [[i] for i in range(n)]
    total = 0
    for value, i, j in sorted(((like[i][j], i, j) for i in range(n) for j in range(i + 1, n)), reverse=True):
        a, b = group[i], group[j]
        if a is b or len(a) + len(b) > s:
            continue
        gain = sum(like[x][y] for x in a for y in b)
        if gain > 0:
            total += gain
            a.extend(b)
            for y in b:
                group[y] = a
    print(total)


main()
