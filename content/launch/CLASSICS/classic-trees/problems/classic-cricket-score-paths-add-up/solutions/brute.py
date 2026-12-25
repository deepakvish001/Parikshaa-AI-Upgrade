import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    up = [0] * (n + 1)
    val = [0] * (n + 1)
    for i in range(1, n + 1):
        val[i] = data[3 * i - 1]
        for c in (data[3 * i], data[3 * i + 1]):
            if c:
                up[c] = i
    answer = 0
    for i in range(1, n + 1):
        total, v = 0, i
        while v:
            total += val[v]
            if total == k:
                answer += 1
            v = up[v]
    print(answer)


main()
