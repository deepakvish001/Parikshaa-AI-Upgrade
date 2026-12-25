import sys


def fewest_left(a):
    n = len(a)
    clear = [[False] * (n + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        clear[i][i] = True
    for i in range(n - 2, -1, -1):
        partners = [k for k in range(i + 1, n) if abs(a[i] - a[k]) <= 1 and clear[i + 1][k]]
        for end in range(i + 2, n + 1, 2):
            for k in partners:
                if k < end and clear[k + 1][end]:
                    clear[i][end] = True
                    break
    left = [0] * (n + 1)
    for end in range(1, n + 1):
        low = left[end - 1] + 1
        for start in range(end - 2, -1, -2):
            if clear[start][end] and left[start] < low:
                low = left[start]
        left[end] = low  # viz: prefix
    return left[n]


def main():
    data = sys.stdin.read().split()
    print(fewest_left([int(x) for x in data[1:]]))


main()
