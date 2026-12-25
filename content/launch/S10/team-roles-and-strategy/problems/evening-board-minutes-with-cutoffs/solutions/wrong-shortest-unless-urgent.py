import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    d = data[1:n + 1]
    c = data[n + 1:]
    short = sorted(range(n), key=lambda i: (d[i], c[i]))
    urgent = sorted(range(n), key=lambda i: (c[i], d[i]))
    done = [False] * n
    a = b = 0
    clock = total = 0
    for _ in range(n):
        while done[short[a]]:
            a += 1
        while done[urgent[b]]:
            b += 1
        i, j = short[a], urgent[b]
        if i != j and clock + d[i] + d[j] > c[j]:
            i = j
        done[i] = True
        clock += d[i]
        total += clock
        if clock > c[i]:
            print(-1)
            return
    print(total)


main()
