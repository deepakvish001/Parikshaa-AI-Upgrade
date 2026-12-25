import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:n + 2]]
    big = 10 ** 18
    best = [0] + [big] * n
    answer = big
    for _ in range(d):
        nxt = [0] + [big] * n
        for end in range(1, n + 1):
            for start in range(end):
                part = a[start:end]
                value = max(best[start], sum(part) - max(part))
                nxt[end] = min(nxt[end], value)
        best = nxt
        answer = min(answer, best[n])
    print(answer)


main()
