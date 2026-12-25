import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:1 + n]
    m = data[1 + n]
    b = data[2 + n:]
    every = [(a[i], 1, i + 1) for i in range(n)] + [(b[j], 0, n + j + 1) for j in range(m)]
    every.sort()
    if not every:
        print("empty")
        return
    print(*[e[0] for e in every])
    print(*[e[2] for e in every])


main()
